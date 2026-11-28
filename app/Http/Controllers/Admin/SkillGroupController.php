<?php

namespace App\Http\Controllers\Admin;

use App\Enums\SkillIllustration;
use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\SkillGroupRequest;
use App\Models\SkillGroup;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class SkillGroupController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/SkillGroups/Index', [
            'groups' => SkillGroup::ordered()->with('skills')->get(),
        ]);
    }

    public function create(): Response
    {
        return $this->form();
    }

    public function store(SkillGroupRequest $request): RedirectResponse
    {
        DB::transaction(function () use ($request): void {
            $group = SkillGroup::create($request->safe()->only('name', 'illustration'));
            $group->syncSkills($request->validated('skills'));
        });

        Inertia::flash('success', 'Groupe de compétences ajouté.');

        return to_route('admin.skill-groups.index');
    }

    public function edit(SkillGroup $skillGroup): Response
    {
        return $this->form($skillGroup->load('skills'));
    }

    public function update(SkillGroupRequest $request, SkillGroup $skillGroup): RedirectResponse
    {
        DB::transaction(function () use ($request, $skillGroup): void {
            $skillGroup->update($request->safe()->only('name', 'illustration'));
            $skillGroup->syncSkills($request->validated('skills'));
        });

        Inertia::flash('success', 'Groupe de compétences mis à jour.');

        return to_route('admin.skill-groups.index');
    }

    /**
     * Supprime le groupe ; ses compétences sont supprimées en cascade par la base.
     */
    public function destroy(SkillGroup $skillGroup): RedirectResponse
    {
        $skillGroup->delete();

        Inertia::flash('success', 'Groupe de compétences supprimé.');

        return to_route('admin.skill-groups.index');
    }

    private function form(?SkillGroup $group = null): Response
    {
        return Inertia::render('Admin/SkillGroups/Form', [
            'group' => $group,
            'illustrations' => SkillIllustration::options(),
        ]);
    }
}
