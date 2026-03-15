<?php

use App\Models\User as AppUser;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Laravel\Socialite\Facades\Socialite;
use Laravel\Socialite\Two\User;

uses(RefreshDatabase::class);

it('redirects to google', function () {
    Socialite::fake('google');

    $this->get(route('google.redirect'))
        ->assertRedirect();
});

it('creates a user and logs them in on callback', function () {
    Socialite::fake('google', (new User())->map([
        'id' => 'google-123',
        'name' => 'Jamie Sample',
        'email' => 'jamie@example.com',
        'avatar' => 'https://example.test/avatar.png',
    ]));

    $this->get(route('google.callback'))
        ->assertRedirect('/dashboard');

    $this->assertAuthenticated();

    $this->assertDatabaseHas('users', [
        'email' => 'jamie@example.com',
        'google_id' => 'google-123',
        'username' => 'jamie',
        'avatar' => 'https://example.test/avatar.png',
        'is_active' => true,
    ]);

    $user = AppUser::query()->where('email', 'jamie@example.com')->firstOrFail();

    $this->actingAs($user)
        ->get(route('dashboard'), ['X-Inertia' => 'true'])
        ->assertInertia(fn (Assert $page) => $page
            ->where('auth.user.avatar', 'https://example.test/avatar.png')
        );
});
