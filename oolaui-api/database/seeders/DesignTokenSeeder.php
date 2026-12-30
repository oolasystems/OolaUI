<?php

namespace Database\Seeders;

use App\Models\Studio\DesignTheme;
use App\Models\Studio\DesignThemeTokenValue;
use App\Models\Studio\DesignToken;
use App\Models\Studio\DesignTokenGroup;
use App\Models\Studio\DesignTokenSet;
use Illuminate\Database\Seeder;

class DesignTokenSeeder extends Seeder
{
    public function run(): void
    {
        $set = DesignTokenSet::firstOrCreate(
            ['slug' => 'oola-default'],
            [
                'name' => 'Oola Default',
                'description' => 'Starter token set for Oola UI projects.',
                'version' => 1,
                'is_system' => true,
                'is_default' => true,
                'status' => 'active',
            ]
        );

        $groups = [];
        $groupDefinitions = [
            'palette' => 'Colour palette',
            'typography' => 'Typography',
            'spacing' => 'Spacing',
            'radius' => 'Border radius',
            'elevation' => 'Elevation',
            'sizing' => 'Sizing',
            'breakpoints' => 'Breakpoints',
            'motion' => 'Motion',
            'semantic' => 'Semantic roles',
            'component' => 'Component tokens',
        ];

        foreach ($groupDefinitions as $key => $label) {
            $groups[$key] = DesignTokenGroup::firstOrCreate(
                ['token_set_id' => $set->id, 'group_key' => $key],
                ['label' => $label, 'sort_order' => count($groups) * 10]
            );
        }

        $definitions = [
            // Primitive colour palette
            ['palette-blue-600', 'Blue 600', 'primitive', 'color', '#2563EB', 'palette'],
            ['palette-blue-700', 'Blue 700', 'primitive', 'color', '#1D4ED8', 'palette'],
            ['palette-teal-500', 'Teal 500', 'primitive', 'color', '#14B8A6', 'palette'],
            ['palette-neutral-0', 'Neutral 0', 'primitive', 'color', '#FFFFFF', 'palette'],
            ['palette-neutral-50', 'Neutral 50', 'primitive', 'color', '#F8FAFC', 'palette'],
            ['palette-neutral-100', 'Neutral 100', 'primitive', 'color', '#F1F5F9', 'palette'],
            ['palette-neutral-500', 'Neutral 500', 'primitive', 'color', '#64748B', 'palette'],
            ['palette-neutral-700', 'Neutral 700', 'primitive', 'color', '#334155', 'palette'],
            ['palette-neutral-900', 'Neutral 900', 'primitive', 'color', '#0F172A', 'palette'],
            ['palette-green-600', 'Green 600', 'primitive', 'color', '#16A34A', 'palette'],
            ['palette-amber-600', 'Amber 600', 'primitive', 'color', '#D97706', 'palette'],
            ['palette-red-600', 'Red 600', 'primitive', 'color', '#DC2626', 'palette'],

            // Typography
            ['font-family-sans', 'Sans font family', 'primitive', 'font_family', 'Inter, ui-sans-serif, system-ui, sans-serif', 'typography'],
            ['font-size-xs', 'Extra small', 'primitive', 'font_size', '0.75rem', 'typography'],
            ['font-size-sm', 'Small', 'primitive', 'font_size', '0.875rem', 'typography'],
            ['font-size-md', 'Medium', 'primitive', 'font_size', '1rem', 'typography'],
            ['font-size-lg', 'Large', 'primitive', 'font_size', '1.125rem', 'typography'],
            ['font-size-xl', 'Extra large', 'primitive', 'font_size', '1.25rem', 'typography'],
            ['font-weight-regular', 'Regular weight', 'primitive', 'font_weight', '400', 'typography'],
            ['font-weight-semibold', 'Semibold weight', 'primitive', 'font_weight', '600', 'typography'],
            ['font-weight-bold', 'Bold weight', 'primitive', 'font_weight', '700', 'typography'],
            ['line-height-normal', 'Normal line height', 'primitive', 'line_height', '1.5', 'typography'],

            // Spacing, radius, elevation, sizing, breakpoints and motion
            ['space-1', 'Space 1', 'primitive', 'spacing', '0.25rem', 'spacing'],
            ['space-2', 'Space 2', 'primitive', 'spacing', '0.5rem', 'spacing'],
            ['space-3', 'Space 3', 'primitive', 'spacing', '0.75rem', 'spacing'],
            ['space-4', 'Space 4', 'primitive', 'spacing', '1rem', 'spacing'],
            ['space-5', 'Space 5', 'primitive', 'spacing', '1.25rem', 'spacing'],
            ['space-6', 'Space 6', 'primitive', 'spacing', '1.5rem', 'spacing'],
            ['space-8', 'Space 8', 'primitive', 'spacing', '2rem', 'spacing'],
            ['radius-none', 'No radius', 'primitive', 'radius', '0', 'radius'],
            ['radius-sm', 'Small radius', 'primitive', 'radius', '0.25rem', 'radius'],
            ['radius-md', 'Medium radius', 'primitive', 'radius', '0.375rem', 'radius'],
            ['radius-lg', 'Large radius', 'primitive', 'radius', '0.75rem', 'radius'],
            ['radius-pill', 'Pill radius', 'primitive', 'radius', '9999px', 'radius'],
            ['shadow-sm', 'Small shadow', 'primitive', 'shadow', '0 1px 2px rgb(15 23 42 / 0.08)', 'elevation'],
            ['shadow-md', 'Medium shadow', 'primitive', 'shadow', '0 4px 12px rgb(15 23 42 / 0.10)', 'elevation'],
            ['control-height-sm', 'Small control height', 'primitive', 'dimension', '2rem', 'sizing'],
            ['control-height-md', 'Medium control height', 'primitive', 'dimension', '2.5rem', 'sizing'],
            ['control-height-lg', 'Large control height', 'primitive', 'dimension', '3rem', 'sizing'],
            ['breakpoint-sm', 'Small breakpoint', 'primitive', 'breakpoint', '640px', 'breakpoints'],
            ['breakpoint-md', 'Medium breakpoint', 'primitive', 'breakpoint', '768px', 'breakpoints'],
            ['breakpoint-lg', 'Large breakpoint', 'primitive', 'breakpoint', '1024px', 'breakpoints'],
            ['breakpoint-xl', 'Extra large breakpoint', 'primitive', 'breakpoint', '1280px', 'breakpoints'],
            ['motion-fast', 'Fast motion', 'primitive', 'duration', '120ms', 'motion'],
            ['motion-normal', 'Normal motion', 'primitive', 'duration', '200ms', 'motion'],

            // Semantic tokens
            ['color-primary', 'Primary colour', 'semantic', 'color', null, 'semantic', 'palette-blue-600'],
            ['color-primary-hover', 'Primary hover', 'semantic', 'color', null, 'semantic', 'palette-blue-700'],
            ['color-accent', 'Accent colour', 'semantic', 'color', null, 'semantic', 'palette-teal-500'],
            ['surface-page', 'Page surface', 'semantic', 'color', null, 'semantic', 'palette-neutral-50'],
            ['surface-card', 'Card surface', 'semantic', 'color', null, 'semantic', 'palette-neutral-0'],
            ['text-primary', 'Primary text', 'semantic', 'color', null, 'semantic', 'palette-neutral-900'],
            ['text-secondary', 'Secondary text', 'semantic', 'color', null, 'semantic', 'palette-neutral-500'],
            ['border-subtle', 'Subtle border', 'semantic', 'color', null, 'semantic', 'palette-neutral-100'],
            ['color-success', 'Success', 'semantic', 'color', null, 'semantic', 'palette-green-600'],
            ['color-warning', 'Warning', 'semantic', 'color', null, 'semantic', 'palette-amber-600'],
            ['color-danger', 'Danger', 'semantic', 'color', null, 'semantic', 'palette-red-600'],

            // Component tokens
            ['button-background', 'Button background', 'component', 'color', null, 'component', 'color-primary'],
            ['button-background-hover', 'Button hover background', 'component', 'color', null, 'component', 'color-primary-hover'],
            ['button-radius', 'Button radius', 'component', 'radius', null, 'component', 'radius-md'],
            ['button-height', 'Button height', 'component', 'dimension', null, 'component', 'control-height-md'],
            ['card-background', 'Card background', 'component', 'color', null, 'component', 'surface-card'],
            ['card-radius', 'Card radius', 'component', 'radius', null, 'component', 'radius-lg'],
            ['input-border', 'Input border', 'component', 'color', null, 'component', 'border-subtle'],
            ['input-height', 'Input height', 'component', 'dimension', null, 'component', 'control-height-md'],
        ];

        $tokenIds = [];
        foreach ($definitions as $order => $definition) {
            [$key, $label, $layer, $type, $value, $groupKey] = $definition;
            $referenceKey = $definition[6] ?? null;
            $token = DesignToken::firstOrCreate(
                ['token_set_id' => $set->id, 'token_key' => $key],
                [
                    'group_id' => $groups[$groupKey]->id,
                    'label' => $label,
                    'layer' => $layer,
                    'token_type' => $type,
                    'value' => $value,
                    'description' => null,
                    'is_active' => true,
                    'sort_order' => $order * 10,
                ]
            );
            $tokenIds[$key] = $token->id;
            if ($referenceKey) {
                $token->update(['reference_token_id' => $tokenIds[$referenceKey] ?? null]);
            }
        }

        $light = DesignTheme::firstOrCreate(
            ['token_set_id' => $set->id, 'slug' => 'light'],
            ['name' => 'Light', 'mode' => 'light', 'description' => 'Default light theme.', 'is_system' => true, 'is_default' => true]
        );
        $dark = DesignTheme::firstOrCreate(
            ['token_set_id' => $set->id, 'slug' => 'dark'],
            ['name' => 'Dark', 'mode' => 'dark', 'description' => 'Dark theme using the same semantic token contract.', 'is_system' => true, 'is_default' => false]
        );

        $darkOverrides = [
            'palette-neutral-0' => '#0B1220',
            'palette-neutral-50' => '#111C2E',
            'palette-neutral-100' => '#243247',
            'palette-neutral-500' => '#A7B4C7',
            'palette-neutral-700' => '#D5DFEA',
            'palette-neutral-900' => '#F5F8FC',
        ];

        foreach ($darkOverrides as $key => $value) {
            if (isset($tokenIds[$key])) {
                DesignThemeTokenValue::updateOrCreate(
                    ['theme_id' => $dark->id, 'token_id' => $tokenIds[$key]],
                    ['value' => $value]
                );
            }
        }
    }
}
