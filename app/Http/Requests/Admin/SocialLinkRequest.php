<?php

namespace App\Http\Requests\Admin;

use App\Enums\SocialPlatform;
use App\Models\SocialLink;
use Illuminate\Contracts\Validation\ValidationRule;
use Illuminate\Validation\Rule;

class SocialLinkRequest extends AdminRequest
{
    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'platform' => ['required', Rule::enum(SocialPlatform::class), Rule::unique(SocialLink::class)->ignore($this->route('social_link'))],
            'label' => ['required', 'string', 'max:50'],
            'handle' => ['required', 'string', 'max:100'],
            'url' => ['required', 'string', 'url:https,http', 'max:255'],
        ];
    }

    /**
     * Get custom messages for validator errors.
     *
     * @return array<string, string>
     */
    public function messages(): array
    {
        return [
            'platform.unique' => 'Un lien existe déjà pour ce réseau.',
        ];
    }
}
