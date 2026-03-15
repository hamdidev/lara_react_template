<?php

namespace App\Http\Controllers\Auth;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Arr;
use Illuminate\Support\Str;
use Laravel\Socialite\Contracts\User as SocialiteUser;
use Laravel\Socialite\Facades\Socialite;
use Symfony\Component\HttpFoundation\RedirectResponse;

class GoogleController extends Controller
{
    public function redirect(): RedirectResponse
    {
        return Socialite::driver('google')->redirect();
    }

    public function callback(): RedirectResponse
    {
        try {
            $googleUser = Socialite::driver('google')->user();
        } catch (\Exception $e) {
            return redirect()->route('login')
                ->with('error', 'Google authentication failed. Please try again.');
        }

        if (! $googleUser->getEmail()) {
            return redirect()->route('login')
                ->with('error', 'Google authentication did not return an email address.');
        }

        $userQuery = User::query()
            ->where('google_id', $googleUser->getId())
            ->orWhere('email', $googleUser->getEmail());

        $user = $userQuery->first();
        $avatarUrl = $this->resolveGoogleAvatar($googleUser);

        if ($user) {
            $updatePayload = [];

            if (! $user->google_id) {
                $updatePayload['google_id'] = $googleUser->getId();
            }

            if ($avatarUrl) {
                $updatePayload['avatar'] = $avatarUrl;
            }

            if (! $user->email_verified_at) {
                $updatePayload['email_verified_at'] = now();
            }

            if ($updatePayload !== []) {
                $user->update($updatePayload);
            }
        } else {
            $user = User::create([
                'name'              => $googleUser->getName() ?? $googleUser->getEmail(),
                'username'          => $this->generateUniqueUsername($googleUser->getEmail()),
                'email'             => $googleUser->getEmail(),
                'password'          => Str::random(32),
                'google_id'         => $googleUser->getId(),
                'avatar'            => $avatarUrl,
                'role'              => 'user',
                'is_active'         => true,
                'email_verified_at' => now(),
            ]);
        }

        if (! $user->is_active) {
            return redirect()->route('login')
                ->with('error', 'Your account has been deactivated. Please contact support.');
        }

        Auth::login($user, remember: true);

        return redirect()->intended(
            $user->isAdmin() ? '/admin/dashboard' : route('user.dashboard')
        );
    }

    private function generateUniqueUsername(string $email): string
    {
        $base = Str::slug(Str::before($email, '@'));

        if ($base === '') {
            $base = 'user';
        }

        $username = $base;
        $suffix = 1;

        while (User::query()->where('username', $username)->exists()) {
            $username = $base . '-' . $suffix;
            $suffix++;
        }

        return $username;
    }

    private function resolveGoogleAvatar(SocialiteUser $googleUser): ?string
    {
        $avatar = $googleUser->getAvatar();

        if (is_string($avatar) && $avatar !== '') {
            return $avatar;
        }

        $raw = $googleUser->getRaw();

        if (! is_array($raw)) {
            return null;
        }

        $rawAvatar = Arr::get($raw, 'picture');

        if (! is_string($rawAvatar) || $rawAvatar === '') {
            return null;
        }

        return $rawAvatar;
    }
}
