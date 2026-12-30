<?php

namespace App\Http\Controllers;

use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Illuminate\View\View;
use Throwable;

class PublicEnquiryController extends Controller
{
    public function about(): View
    {
        return view('public.pages.about');
    }

    public function contact(): View
    {
        return view('public.pages.contact');
    }

    public function requestDemo(): View
    {
        return view('public.pages.request-demo');
    }

    public function submitContact(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:190'],
            'subject' => ['required', 'string', 'max:160'],
            'message' => ['required', 'string', 'max:5000'],
            'website' => ['prohibited'],
        ]);

        return $this->sendEnquiry(
            $data,
            'Oola UI contact enquiry: '.$data['subject'],
            'contact'
        );
    }

    public function submitDemo(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email:rfc', 'max:190'],
            'organization' => ['nullable', 'string', 'max:190'],
            'role' => ['nullable', 'string', 'max:120'],
            'use_case' => ['required', 'string', 'max:5000'],
            'website' => ['prohibited'],
        ]);

        return $this->sendEnquiry(
            $data,
            'Oola UI demo request',
            'request-demo'
        );
    }

    /**
     * Send a validated public enquiry to the Oola Systems contact mailbox.
     *
     * The production environment must configure a working Laravel mailer.
     * The application deliberately does not report success if delivery fails.
     */
    private function sendEnquiry(array $data, string $subject, string $returnRoute): RedirectResponse
    {
        $recipient = config('oola.contact_email', 'hello@oolasystems.com');

        // Never tell a production visitor an enquiry was emailed when the
        // application is configured only to write mail to a log/array.
        if (app()->environment('production') && in_array(config('mail.default'), ['log', 'array'], true)) {
            Log::error('Oola UI public enquiry mailer is not configured for production.', [
                'mailer' => config('mail.default'),
                'sender_email' => $data['email'],
            ]);

            return back()
                ->withInput($data)
                ->withErrors(['delivery' => 'The enquiry service is temporarily unavailable. Please email hello@oolasystems.com directly.']);
        }

        $body = collect([
            'New enquiry received from the Oola UI website.',
            '',
            'Name: '.$data['name'],
            'Email: '.$data['email'],
            isset($data['organization']) ? 'Organisation: '.($data['organization'] ?: 'Not provided') : null,
            isset($data['role']) ? 'Role: '.($data['role'] ?: 'Not provided') : null,
            isset($data['subject']) ? 'Subject: '.$data['subject'] : null,
            '',
            'Message / use case:',
            $data['message'] ?? $data['use_case'],
        ])->filter(fn ($line) => $line !== null)->implode("\n");

        try {
            Mail::raw($body, function ($message) use ($recipient, $subject, $data): void {
                $message->to($recipient)
                    ->replyTo($data['email'], $data['name'])
                    ->subject($subject);
            });
        } catch (Throwable $exception) {
            Log::error('Oola UI public enquiry email could not be sent.', [
                'subject' => $subject,
                'sender_email' => $data['email'],
                'exception' => $exception->getMessage(),
            ]);

            return back()
                ->withInput($data)
                ->withErrors(['delivery' => 'We could not send your request right now. Please try again later or email hello@oolasystems.com directly.']);
        }

        return redirect()
            ->route($returnRoute)
            ->with('success', 'Thank you. Your message has been sent to the Oola Systems team.');
    }
}
