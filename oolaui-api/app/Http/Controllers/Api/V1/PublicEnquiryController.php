<?php

namespace App\Http\Controllers\Api\V1;

use App\Http\Controllers\Controller;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\Validation\ValidationException;
use Throwable;

class PublicEnquiryController extends Controller
{
    public function contact(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name'=>['required','string','max:120'], 'email'=>['required','email:rfc','max:190'],
            'subject'=>['required','string','max:160'], 'message'=>['required','string','max:5000'], 'website'=>['prohibited'],
        ]);
        $this->send($data, 'Oola UI contact enquiry: '.$data['subject']);
        return response()->json(['message'=>'Thank you. Your message has been sent to the Oola Systems team.'], 202);
    }

    public function demo(Request $request): JsonResponse
    {
        $data = $request->validate([
            'name'=>['required','string','max:120'], 'email'=>['required','email:rfc','max:190'],
            'organization'=>['nullable','string','max:190'], 'role'=>['nullable','string','max:120'],
            'use_case'=>['required','string','max:5000'], 'website'=>['prohibited'],
        ]);
        $this->send($data, 'Oola UI demo request');
        return response()->json(['message'=>'Thank you. Your demo request has been sent to the Oola Systems team.'], 202);
    }

    private function send(array $data, string $subject): void
    {
        $recipient = config('oola.contact_email', 'hello@oolasystems.com');
        if (app()->environment('production') && in_array(config('mail.default'), ['log','array'], true)) {
            Log::error('Oola UI public enquiry mailer is not configured for production.', ['mailer'=>config('mail.default'),'sender_email'=>$data['email']]);
            throw ValidationException::withMessages(['delivery'=>['The enquiry service is temporarily unavailable. Please email hello@oolasystems.com directly.']]);
        }
        $body = collect([
            'New enquiry received from the Oola UI website.', '', 'Name: '.$data['name'], 'Email: '.$data['email'],
            isset($data['organization']) ? 'Organisation: '.($data['organization'] ?: 'Not provided') : null,
            isset($data['role']) ? 'Role: '.($data['role'] ?: 'Not provided') : null,
            isset($data['subject']) ? 'Subject: '.$data['subject'] : null, '', 'Message / use case:', $data['message'] ?? $data['use_case'],
        ])->filter(fn ($line)=>$line!==null)->implode("\n");
        try {
            Mail::raw($body, function ($message) use ($recipient,$subject,$data): void {
                $message->to($recipient)->replyTo($data['email'],$data['name'])->subject($subject);
            });
        } catch (Throwable $exception) {
            Log::error('Oola UI public enquiry email could not be sent.', ['subject'=>$subject,'sender_email'=>$data['email'],'exception'=>$exception->getMessage()]);
            throw ValidationException::withMessages(['delivery'=>['We could not send your request right now. Please try again later or email hello@oolasystems.com directly.']]);
        }
    }
}
