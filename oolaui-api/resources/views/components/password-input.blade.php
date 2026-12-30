@props([
    'id',
    'name',
    'label' => 'Password',
    'autocomplete' => 'current-password',
    'required' => false,
])

<div class="password-field">
    @if($label)
        <label for="{{ $id }}">{{ $label }}</label>
    @endif

    <div class="password-input-wrap">
        <input
            id="{{ $id }}"
            name="{{ $name }}"
            type="password"
            autocomplete="{{ $autocomplete }}"
            data-password-input
            @if($required) required @endif
            {{ $attributes->except(['id', 'name', 'type', 'autocomplete', 'required']) }}
        >

        <button
            class="password-visibility-toggle"
            type="button"
            data-password-toggle
            aria-label="Show password"
            aria-pressed="false"
            aria-controls="{{ $id }}"
        >
            <svg data-password-eye-open viewBox="0 0 24 24" aria-hidden="true">
                <path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/>
                <circle cx="12" cy="12" r="3"/>
            </svg>
            <svg data-password-eye-closed viewBox="0 0 24 24" aria-hidden="true" hidden>
                <path d="m3 3 18 18M10.6 10.6a2 2 0 0 0 2.8 2.8"/>
                <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c6.4 0 10 7 10 7a15.5 15.5 0 0 1-3.1 3.8M6.2 6.2C3.5 8 2 12 2 12s3.6 7 10 7c1.1 0 2.1-.2 3-.5"/>
            </svg>
        </button>
    </div>
</div>

@once
    <style>
        .password-input-wrap {
            position: relative;
            width: 100%;
        }

        .password-input-wrap input[data-password-input] {
            width: 100%;
            padding-right: 48px;
        }

        .password-visibility-toggle {
            position: absolute;
            top: 50%;
            right: 7px;
            transform: translateY(-50%);
            display: grid;
            place-items: center;
            width: 34px;
            height: 34px;
            margin: 0;
            padding: 0;
            border: 0;
            border-radius: 5px;
            background: transparent;
            color: #64748b;
            cursor: pointer;
        }

        .password-visibility-toggle:hover {
            background: #f1f5f9;
            color: #172033;
        }

        .password-visibility-toggle:focus-visible {
            outline: 2px solid #2563eb;
            outline-offset: 2px;
        }

        .password-visibility-toggle svg {
            display: block;
            width: 19px;
            height: 19px;
            fill: none;
            stroke: currentColor;
            stroke-width: 1.8;
            stroke-linecap: round;
            stroke-linejoin: round;
        }

        .password-visibility-toggle svg[hidden] {
            display: none;
        }
    </style>

    <script>
        document.addEventListener('click', function (event) {
            const button = event.target.closest('[data-password-toggle]');

            if (!button) {
                return;
            }

            const inputId = button.getAttribute('aria-controls');
            const input = inputId ? document.getElementById(inputId) : null;

            if (!input) {
                return;
            }

            const shouldShow = input.type === 'password';
            input.type = shouldShow ? 'text' : 'password';

            button.setAttribute('aria-label', shouldShow ? 'Hide password' : 'Show password');
            button.setAttribute('aria-pressed', String(shouldShow));

            const openEye = button.querySelector('[data-password-eye-open]');
            const closedEye = button.querySelector('[data-password-eye-closed]');

            if (openEye) openEye.hidden = shouldShow;
            if (closedEye) closedEye.hidden = !shouldShow;
        });
    </script>
@endonce
