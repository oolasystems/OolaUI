@extends('public.layouts.utility')

@section('title', 'Contact Oola UI')
@section('meta_description', 'Contact the Oola Systems team about Oola UI, the reusable React component framework.')

@section('content')
<div class="intro">
    <div class="kicker">Get in touch</div>
    <h1>Contact Oola UI</h1>
    <p class="lead">Have a question about the Oola UI component framework, documentation, adoption or collaboration? Send a message to the Oola Systems team.</p>
</div>
<div class="panel">
    @if (session('success'))<div class="alert success" role="status">{{ session('success') }}</div>@endif
    @if ($errors->has('delivery'))<div class="alert failure" role="alert">{{ $errors->first('delivery') }}</div>@endif
    <form method="POST" action="{{ route('contact.submit') }}">
        @csrf
        <div class="form-grid">
            <div class="field">
                <label for="name">Your name *</label>
                <input id="name" name="name" value="{{ old('name') }}" autocomplete="name" required maxlength="120">
                @error('name')<span class="error">{{ $message }}</span>@enderror
            </div>
            <div class="field">
                <label for="email">Email address *</label>
                <input id="email" name="email" type="email" value="{{ old('email') }}" autocomplete="email" required maxlength="190">
                @error('email')<span class="error">{{ $message }}</span>@enderror
            </div>
            <div class="field field-full">
                <label for="subject">Subject *</label>
                <input id="subject" name="subject" value="{{ old('subject') }}" required maxlength="160">
                @error('subject')<span class="error">{{ $message }}</span>@enderror
            </div>
            <div class="field field-full">
                <label for="message">How can we help? *</label>
                <textarea id="message" name="message" required maxlength="5000">{{ old('message') }}</textarea>
                @error('message')<span class="error">{{ $message }}</span>@enderror
            </div>
            <div class="field" aria-hidden="true" style="position:absolute;left:-10000px">
                <label for="website">Leave this field empty</label>
                <input id="website" name="website" tabindex="-1" autocomplete="off">
            </div>
        </div>
        <div class="form-actions"><button class="button button-primary" type="submit">Send message</button><span class="hint">Required fields are marked with *.</span></div>
    </form>
    <p class="contact-note">Prefer email? <a href="mailto:hello@oolasystems.com">hello@oolasystems.com</a></p>
</div>
@endsection
