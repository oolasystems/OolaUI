<?php

namespace Tests\Feature\Platform;

use Tests\TestCase;

class PublicWebsiteTest extends TestCase
{
    public function test_public_information_pages_are_available(): void
    {
        $this->get('/about')->assertOk()->assertSee('About Oola UI');
        $this->get('/contact')->assertOk()->assertSee('Contact Oola UI');
        $this->get('/request-demo')->assertOk()->assertSee('Request an Oola UI demo');
    }

    public function test_homepage_links_to_public_information_pages_and_studio(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertSee(route('about'), false)
            ->assertSee(route('contact'), false)
            ->assertSee(route('request-demo'), false)
            ->assertSee(rtrim(config('oola.studio_url'), '/') . '/login', false);
    }
}
