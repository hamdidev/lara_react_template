<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;

class SettingsController extends Controller
{
    public function index()
    {
        return inertia('Admin/Settings', [
            'settings' => [
                'app_name'        => config('app.name'),
                'app_url'         => config('app.url'),
                'app_env'         => config('app.env'),
                'php_version'     => PHP_VERSION,
                'laravel_version' => app()->version(),
            ],
        ]);
    }

    public function update(Request $request)
    {
        return back()->with('success', 'Settings saved.');
    }
}
