<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Sign in — Oola UI Studio</title>
<style>
*{box-sizing:border-box}body{margin:0;min-height:100vh;display:grid;place-items:center;background:linear-gradient(135deg,#101b32,#1d3555);font:14px Inter,"Segoe UI",Arial,sans-serif;color:#18243b}
.card{width:min(420px,calc(100% - 32px));padding:34px;background:#fff;border-radius:12px;box-shadow:0 25px 80px #07132655}.brand{font-size:25px;font-weight:850;color:#101b32}.brand span{color:#14ae9a}.kicker{margin-top:4px;color:#8190a5;font-size:9px;letter-spacing:1.4px;font-weight:800}
h1{font-size:23px;margin:30px 0 7px;color:#101b32}.lead{color:#68778c;font-size:13px;line-height:1.6;margin-bottom:24px}
label{display:block;font-size:12px;font-weight:700;margin:14px 0 6px}input{width:100%;height:43px;border:1px solid #cbd5e1;border-radius:6px;padding:0 12px;font:inherit}button[type=submit]{width:100%;height:44px;margin-top:22px;border:0;border-radius:6px;background:#20c9b0;color:#082d2a;font-weight:800;cursor:pointer}
.error{margin-top:12px;color:#a51f1a;font-size:12px}.success{margin-top:12px;color:#126343;font-size:12px}.foot{margin-top:22px;color:#8390a2;font-size:11px;text-align:center}
.remember{display:flex;align-items:center;gap:8px;font-weight:500;margin-top:14px}.remember input{width:15px;height:15px}
</style></head>
<body><main class="card">
<a class="brand" href="{{ route('home') }}">oola<span>ui</span></a><div class="kicker">STUDIO · DESIGN SYSTEM</div>
<h1>Welcome back</h1><p class="lead">Sign in to manage design tokens, themes and framework foundations.</p>
@if(session('success'))<div class="success">{{ session('success') }}</div>@endif
@if($errors->any())<div class="error">{{ $errors->first() }}</div>@endif
<form method="POST" action="{{ route('studio.login.store') }}">@csrf
<label for="email">Email address</label><input id="email" name="email" type="email" value="{{ old('email') }}" required autofocus autocomplete="username">
<x-password-input id="password" name="password" label="Password" autocomplete="current-password" required />
<label class="remember"><input type="checkbox" name="remember" value="1"> Remember me</label>
<button type="submit">Sign in to Studio</button></form>
<div class="foot">Access is restricted to provisioned Studio users.</div>
</main></body></html>
