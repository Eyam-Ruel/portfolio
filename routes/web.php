<?php

use App\Http\Controllers\Admin\ContactMessageController;
use App\Http\Controllers\Admin\CvController;
use App\Http\Controllers\Admin\DashboardController;
use App\Http\Controllers\Admin\EducationEntryController;
use App\Http\Controllers\Admin\ExpertiseController;
use App\Http\Controllers\Admin\ProfileController;
use App\Http\Controllers\Admin\ProjectController;
use App\Http\Controllers\Admin\ReorderController;
use App\Http\Controllers\Admin\SkillGroupController;
use App\Http\Controllers\Admin\SocialLinkController;
use App\Http\Controllers\Auth\AuthenticatedSessionController;
use App\Http\Controllers\Site\ContactController;
use App\Http\Controllers\Site\CvController as SiteCvController;
use App\Http\Controllers\Site\HomeController;
use App\Http\Controllers\Site\LegalController;
use Illuminate\Support\Facades\Route;

/*
| Site public : le contenu vient de la base et s'édite dans l'administration.
*/

Route::get('/', HomeController::class)->name('home');
Route::get('/mentions-legales', LegalController::class)->name('legal');
Route::get('/cv', SiteCvController::class)->name('cv');
Route::post('/contact', ContactController::class)->middleware('throttle:contact')->name('contact');

// Anciennes adresses du site statique, conservées pour les liens déjà partagés.
Route::permanentRedirect('/index.html', '/');
Route::permanentRedirect('/mentions.html', '/mentions-legales');
Route::permanentRedirect('/cv-eyam-ruel.pdf', '/cv');

// Banc d'essai des poses de la mascotte, uniquement en local.
if (app()->isLocal()) {
    Route::inertia('/frog-lab', 'Dev/FrogLab')->name('frog-lab');
}

/*
| Administration : la connexion est réservée aux invités, le reste aux comptes admin.
*/

Route::prefix('admin')->group(function () {
    Route::middleware('guest')->group(function () {
        Route::get('/login', [AuthenticatedSessionController::class, 'create'])->name('login');
        Route::post('/login', [AuthenticatedSessionController::class, 'store'])->name('login.store');
    });

    Route::post('/logout', [AuthenticatedSessionController::class, 'destroy'])->middleware('auth')->name('logout');

    Route::middleware(['auth', 'admin'])->name('admin.')->group(function () {
        Route::get('/', DashboardController::class)->name('dashboard');

        Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
        Route::put('/profile', [ProfileController::class, 'update'])->name('profile.update');
        Route::put('/profile/cv', [CvController::class, 'update'])->name('cv.update');
        Route::delete('/profile/cv', [CvController::class, 'destroy'])->name('cv.destroy');

        // Déclarée avant les ressources : « order » serait sinon lu comme un identifiant.
        Route::put('/{list}/order', ReorderController::class)->name('order.update');

        Route::resource('social-links', SocialLinkController::class)->except('show');
        Route::resource('education-entries', EducationEntryController::class)->except('show');
        Route::resource('expertises', ExpertiseController::class)->except('show');
        Route::resource('skill-groups', SkillGroupController::class)->except('show');
        Route::resource('projects', ProjectController::class)->except('show');
        Route::resource('messages', ContactMessageController::class)->only(['index', 'show', 'destroy']);
    });
});
