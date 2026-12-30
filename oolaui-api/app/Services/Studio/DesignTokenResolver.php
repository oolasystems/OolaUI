<?php

namespace App\Services\Studio;

use App\Models\Studio\DesignTheme;
use App\Models\Studio\DesignToken;
use Illuminate\Support\Collection;
use RuntimeException;

class DesignTokenResolver
{
    /** @return array<int, array{token: DesignToken, value: string|null}> */
    public function resolve(DesignTheme $theme): array
    {
        $theme->loadMissing(['tokenSet.tokens.referenceToken', 'values']);
        $tokens = $theme->tokenSet->tokens->keyBy('id');
        $overrides = $theme->values->keyBy('token_id');
        $resolved = [];

        foreach ($tokens as $token) {
            if (!$token->is_active) {
                continue;
            }

            $resolved[$token->id] = [
                'token' => $token,
                'value' => $this->resolveToken($token, $tokens, $overrides, []),
            ];
        }

        return $resolved;
    }

    private function resolveToken(DesignToken $token, Collection $tokens, Collection $overrides, array $visited): ?string
    {
        if (in_array($token->id, $visited, true)) {
            throw new RuntimeException("Circular design token reference detected at [{$token->token_key}].");
        }

        $visited[] = $token->id;
        $override = $overrides->get($token->id);

        if ($override && $override->value !== null && $override->value !== '') {
            return $override->value;
        }

        if ($token->reference_token_id) {
            $target = $tokens->get($token->reference_token_id);
            if (!$target) {
                throw new RuntimeException("Referenced token for [{$token->token_key}] is unavailable.");
            }

            return 'var(--oola-' . $target->token_key . ')';
        }

        return $token->value;
    }
}
