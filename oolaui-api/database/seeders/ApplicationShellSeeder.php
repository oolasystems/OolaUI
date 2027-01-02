<?php
namespace Database\Seeders;
use App\Models\Studio\ApplicationShell; use Illuminate\Database\Seeder;
class ApplicationShellSeeder extends Seeder { public function run(): void { $items=[
['Admin Shell – Classic','admin-shell-classic','Admin','A full-featured administration shell.',['header','left_sidebar','content','footer']],
['Header + Left Sidebar','header-left-sidebar','ERP','A familiar shell for ERP, CRM and internal tools.',['header','left_sidebar','content','footer']],
['Header + Right Sidebar','header-right-sidebar','Dashboard','A workspace with contextual tools on the right.',['header','content','right_sidebar','footer']],
['Header + Footer','header-footer','Portal','A clean layout for public sites.',['header','content','footer']],
['Compact Sidebar Shell','compact-sidebar-shell','Admin','A compact navigation shell.',['header','left_sidebar','content']],
['Marketing / Public Shell','marketing-public-shell','Portal','A spacious public-facing layout.',['header','content','footer']]];
foreach($items as [$name,$slug,$category,$description,$regions]) ApplicationShell::updateOrCreate(['slug'=>$slug],['name'=>$name,'category'=>$category,'description'=>$description,'layout'=>['regions'=>$regions],'is_system'=>true,'is_active'=>true,'created_by'=>null]); } }
