<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Http\Requests\Admin\EducationEntryRequest;
use App\Models\EducationEntry;
use Illuminate\Http\RedirectResponse;
use Inertia\Inertia;
use Inertia\Response;

class EducationEntryController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/EducationEntries/Index', [
            'entries' => EducationEntry::ordered()->get(),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/EducationEntries/Form', ['entry' => null]);
    }

    public function store(EducationEntryRequest $request): RedirectResponse
    {
        EducationEntry::create($request->validated());

        Inertia::flash('success', 'Étape du parcours ajoutée.');

        return to_route('admin.education-entries.index');
    }

    public function edit(EducationEntry $educationEntry): Response
    {
        return Inertia::render('Admin/EducationEntries/Form', ['entry' => $educationEntry]);
    }

    public function update(EducationEntryRequest $request, EducationEntry $educationEntry): RedirectResponse
    {
        $educationEntry->update($request->validated());

        Inertia::flash('success', 'Étape du parcours mise à jour.');

        return to_route('admin.education-entries.index');
    }

    public function destroy(EducationEntry $educationEntry): RedirectResponse
    {
        $educationEntry->delete();

        Inertia::flash('success', 'Étape du parcours supprimée.');

        return to_route('admin.education-entries.index');
    }
}
