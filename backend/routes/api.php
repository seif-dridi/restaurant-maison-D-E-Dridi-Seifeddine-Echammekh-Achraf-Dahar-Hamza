<?php

use App\Http\Controllers\admin\AdminAuthController;
use App\Http\Controllers\admin\AdminDashboardController;
use App\Http\Controllers\admin\MenuController;
use App\Http\Controllers\admin\TempImageController;
use App\Http\Controllers\client\ChangePasswordController;
use App\Http\Controllers\client\ClientProfileController;
use App\Http\Controllers\Client\ReservationController;
use App\Http\Controllers\admin\AdminReservationController;
use App\Http\Controllers\contact\ContactController;
use App\Http\Controllers\contact\replyContoller;
use App\Http\Controllers\front\FrontMenuController;
use App\Http\Controllers\UserAuthController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;




//pour register
Route::post('/user/register', [UserAuthController::class, "register"]);
//authentifier client
Route::post('/user/login', [UserAuthController::class, "authenticate"]);
//authentifier admin
Route::post('/admin/login', [AdminAuthController::class, "authenticate"]);
//afficher menu dans home
Route::get('/menus/home', [FrontMenuController::class, 'homeMenus']);
//afficher menu dans menu
Route::get('/menus/all', [FrontMenuController::class, 'allMenus']);
//recupere infos user connecté
Route::middleware('auth:sanctum')->get('/me', function (Request $request) {
    return response()->json([
        'status' => true,
        'data' => $request->user()
    ]);
});
// ROUTES PROTEGEES
Route::middleware('auth:sanctum')->group(function () {
    //stocker une image
    Route::post('temp-images', [TempImageController::class, "store"]);

    //routes pour client

    //logout client 
    Route::post('/user/logout', [UserAuthController::class, "logout"]);
    //afficher les reservations
    Route::get('/client/reservations_liste', [ReservationController::class, 'index']);
    //creer une reservation
    Route::post('/client/reservations_new', [ReservationController::class, 'store']);
    //cancel une reservation
    Route::put('/client/reservation_cancel/{id}', [ReservationController::class, 'cancel']);
    //modifier les infos pour un client
    Route::post('/client/update-profile', [ClientProfileController::class, 'updateProfile']);
    //contacter admin
    Route::post('/contact', [ContactController::class, 'store']);
    //affichages messages
    Route::get('/my-messages/{email}', [ContactController::class, 'clientMessages']);
    //effacer un message
    Route::delete('/messages/{id}', [ContactController::class, 'destroy']);
    //modifier mpd
    Route::post('/client/change-password',[ChangePasswordController::class, 'changePassword']);


    //pour admin

    //logout admin
    Route::post('/admin/logout', [AdminAuthController::class, "logout"]);
    //creer un nv menu
    Route::post('/admin/menu', [MenuController::class, "store"]);
    //afficher tous les menus
    Route::get('/admin/menu', [MenuController::class, "index"]);
    //afficher un menu particulier
    Route::get('/admin/menu/{id}', [MenuController::class, "show"]);
    //modifier un menu particulier
    Route::put('/admin/menu/{id}', [MenuController::class, "update"]);
    //effacer un menu particulier
    Route::delete('/admin/menu/{id}', [MenuController::class, "destroy"]);
    //afficher reservation
    Route::get('/admin/reservations_list', [AdminReservationController::class, 'index']);
    //afficher les reservations nn confirmees
    Route::get('/admin/reservations/pending', [AdminReservationController::class, 'pending']);
    //afficher les reservations qui vont venir
    Route::get('/admin/reservations/upcoming', [AdminReservationController::class, 'upcoming']);
    //confirmer une reservation
    Route::put('/admin/reservations/{id}/status', [AdminReservationController::class, 'updateStatus']);
    //effacer une reservation
    Route::delete('/admin/reservations/{id}', [AdminReservationController::class, 'destroy']);
    //afficher les messages
    Route::get('/admin/messages', [ContactController::class, 'adminIndex']);
    //marquer messages comme vu
    Route::post('/messages/{id}/read', [ContactController::class, 'markAsRead']);
    //envoyer reponse
    Route::post('/messages/{id}/reply', [replyContoller::class, 'reply']);
    //effacer message
    Route::delete('/messages/{id}', [ContactController::class, 'destroy']);
    //afficher dashboard
    Route::get('/admin/dashboard', [AdminDashboardController::class, 'index']);
    //afficher les activites recentes
    Route::get('/admin/activity', [AdminDashboardController::class, 'activity']);
    


});


//Route::get('/user', function (Request $request) {
//return $request->user();
//})->middleware('auth:sanctum');
