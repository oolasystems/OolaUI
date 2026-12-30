@extends('public.layouts.utility')

@section('title', 'Request an Oola UI Demo')
@section('meta_description', 'Request a product walkthrough of Oola UI from Oola Systems.')

@section('content')
<div class="intro">
    <div class="kicker">Product walkthrough</div>
    <h1>Request an Oola UI demo</h1>
    <p class="lead">Tell us a little about your team and what you are building. The Oola Systems team will follow up to arrange a suitable product discussion or walkthrough.</p>
</div>
<div class="panel">
    @if (session('success'))<div class="alert success" role="status">{{ session('success') }}</div>@endif
    @if ($errors->has('delivery'))<div class="alert failure" role="alert">{{ $errors->first('delivery') }}</div>@endif
    <form method="POST" action="{{ route('request-demo.submit') }}">
        @csrf
        <div class="form-grid">
            <div class="field">
                <label for="name">Your name *</label>
                <input id="name" name="name" value="{{ old('name') }}" autocomplete="name" required maxlength="120">
                @error('name')<span class="error">{{ $message }}</span>@enderror
            </div>
            <div class="field">
                <label for="email">Work email *</label>
                <input id="email" name="email" type="email" value="{{ old('email') }}" autocomplete="email" required maxlength="190">
                @error('email')<span class="error">{{ $message }}</span>@enderror
            </div>
            <div class="field">
                <label for="organization">Organisation</label>
                <input id="organization" name="organization" value="{{ old('organization') }}" autocomplete="organization" maxlength="190">
                @error('organization')<span class="error">{{ $message }}</span>@enderror
            </div>
            <div class="field">
                <label for="role">Your role</label>
                <input id="role" name="role" value="{{ old('role') }}" maxlength="120">
                @error('role')<span class="error">{{ $message }}</span>@enderror
            </div>
            <div class="field field-full">
                <label for="use_case">What would you like to explore? *</label>
                <textarea id="use_case" name="use_case" required maxlength="5000">{{ old('use_case') }}</textarea>
                @error('use_case')<span class="error">{{ $message }}</span>@enderror
            </div>
            <div class="field" aria-hidden="true" style="position:absolute;left:-10000px">
                <label for="website">Leave this field empty</label>
                <input id="website" name="website" tabindex="-1" autocomplete="off">
            </div>
        </div>
        <div class="form-actions"><button class="button button-primary" type="submit">Submit demo request</button><span class="hint">We will use these details only to respond to your enquiry.</span></div>
    </form>
    <p class="contact-note">You can also contact <a href="mailto:hello@oolasystems.com">hello@oolasystems.com</a>.</p>
</div>
@endsection
