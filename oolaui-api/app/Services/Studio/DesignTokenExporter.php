<?php

namespace App\Services\Studio;

use App\Models\Studio\DesignTheme;
use Illuminate\Support\Str;

class DesignTokenExporter
{
    public function __construct(private readonly DesignTokenResolver $resolver) {}

    public function toCss(DesignTheme $theme): string
    {
        $resolved = $this->resolver->resolve($theme);
        $selector = $theme->mode === 'dark' ? '[data-oola-theme="dark"]' : ':root';
        $lines = ["{$selector} {"];

        foreach ($resolved as $item) {
            $token = $item['token'];
            $value = $item['value'];
            if ($value === null || $value === '') {
                continue;
            }
            $lines[] = '  --oola-' . $token->token_key . ': ' . $value . ';';
        }

        $lines[] = '}';
        return implode("\n", $lines) . "\n";
    }

    public function toJson(DesignTheme $theme): string
    {
        $resolved = $this->resolver->resolve($theme);
        $tokens = [];

        foreach ($resolved as $item) {
            $token = $item['token'];
            $tokens[$token->token_key] = [
                'label' => $token->label,
                'layer' => $token->layer,
                'type' => $token->token_type,
                'value' => $item['value'],
                'description' => $token->description,
            ];
        }

        return json_encode([
            'schemaVersion' => '1.0',
            'name' => $theme->name,
            'mode' => $theme->mode,
            'tokens' => $tokens,
        ], JSON_PRETTY_PRINT | JSON_UNESCAPED_SLASHES | JSON_THROW_ON_ERROR) . "\n";
    }

    public function fileName(DesignTheme $theme, string $format): string
    {
        return Str::slug($theme->name) . '-tokens.' . $format;
    }
}
