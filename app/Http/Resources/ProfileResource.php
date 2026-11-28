<?php

namespace App\Http\Resources;

use App\Models\Profile;
use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

/**
 * @mixin Profile
 */
class ProfileResource extends JsonResource
{
    /**
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'name' => $this->name,
            'role' => $this->role,
            'school' => $this->school,
            'availability' => $this->availability,
            'rhythm' => $this->rhythm,
            'tagline' => $this->tagline,
            'bio' => $this->bio,
            'anecdote' => $this->anecdote,
        ];
    }
}
