<?php

namespace Tests\Feature\Platform;

use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class PublicEnquiryApiTest extends TestCase
{
    public function test_contact_api_sends_email_and_returns_json_confirmation(): void
    {
        Mail::shouldReceive('raw')->once();

        $this->postJson('/api/v1/contact', [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'subject' => 'Question',
            'message' => 'Tell me more.',
        ])->assertAccepted()
            ->assertJsonPath('message', 'Thank you. Your message has been sent to the Oola Systems team.');
    }

    public function test_demo_api_sends_email_and_returns_json_confirmation(): void
    {
        Mail::shouldReceive('raw')->once();

        $this->postJson('/api/v1/request-demo', [
            'name' => 'Test User',
            'email' => 'test@example.com',
            'organization' => 'Example Labs',
            'role' => 'Engineering Lead',
            'use_case' => 'Evaluating Oola UI.',
        ])->assertAccepted();
    }

    public function test_public_enquiry_apis_validate_required_fields(): void
    {
        $this->postJson('/api/v1/contact', [
            'name' => '',
            'email' => 'bad',
            'subject' => '',
            'message' => '',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'email', 'subject', 'message']);

        $this->postJson('/api/v1/request-demo', [
            'name' => 'Test',
            'email' => 'bad',
            'use_case' => '',
        ])->assertUnprocessable()
            ->assertJsonValidationErrors(['email', 'use_case']);
    }
}
