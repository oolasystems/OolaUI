<?php

namespace Database\Seeders;

use App\Models\Studio\Template;
use Illuminate\Database\Seeder;

class TemplateSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            ['name' => 'Standard Website', 'slug' => 'standard-website', 'description' => 'A balanced website layout with header, content and footer.', 'category' => 'Website', 'regions' => ['header', 'content', 'footer']],
            ['name' => 'Admin Dashboard', 'slug' => 'admin-dashboard', 'description' => 'A productivity-focused dashboard with navigation sidebar and workspace.', 'category' => 'Dashboard', 'regions' => ['header', 'left_sidebar', 'content']],
            ['name' => 'Two-Side Workspace', 'slug' => 'two-side-workspace', 'description' => 'A full IDE-style workspace with navigation and inspector panels.', 'category' => 'Workspace', 'regions' => ['header', 'left_sidebar', 'content', 'right_sidebar']],
            ['name' => 'Portal with Footer', 'slug' => 'portal-with-footer', 'description' => 'A portal layout with navigation, main content and footer.', 'category' => 'Portal', 'regions' => ['header', 'left_sidebar', 'content', 'footer']],
            ['name' => 'Full Application Shell', 'slug' => 'full-application-shell', 'description' => 'Complete application shell with both sidebars and footer.', 'category' => 'Application', 'regions' => ['header', 'left_sidebar', 'content', 'right_sidebar', 'footer']],
        ];
        foreach ($items as $item) {
            Template::updateOrCreate(['slug' => $item['slug']], [
                'name' => $item['name'], 'description' => $item['description'], 'category' => $item['category'],
                'layout' => ['regions' => $item['regions'], 'region_order' => $item['regions']], 'is_system' => true, 'is_active' => true,
            ]);
        }
    }
}
