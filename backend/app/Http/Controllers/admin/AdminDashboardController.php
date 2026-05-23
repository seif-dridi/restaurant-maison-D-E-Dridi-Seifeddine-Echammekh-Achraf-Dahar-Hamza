<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use App\Models\Menu;
use App\Models\Message;
use App\Models\Reservation;
use App\Models\User;
use Illuminate\Http\Request;

class AdminDashboardController extends Controller
{
    public function index()
    {
        // USERS
        $users = User::where('role', 'client')->count();
        $newUsers = User::where('role', 'client')
            ->where('created_at', '>=', now()->subDays(7))
            ->count();

        // MENUS
        $menus = Menu::count();

        // RESERVATIONS
        $reservationsTotal = Reservation::count();
        $pendingReservations = Reservation::where('status', 'pending')->count();
        $confirmedReservations = Reservation::where('status', 'confirmed')->count();
        $cancelledReservations = Reservation::where('status', 'cancelled')->count();

        // MESSAGES
        $messagesTotal = Message::count();
        $unreadMessages = Message::where('status', 'unread')->count();
        $repliedMessages = Message::where('status', 'replied')->count();

        // LATEST DATA 
        $latestReservations = Reservation::latest()->take(5)->get();
        $latestMessages = Message::latest()->take(5)->get();

        return response()->json([
            'status' => true,
            'data' => [
                'users' => [
                    'total' => $users,
                    'new' => $newUsers,
                ],

                'menus' => $menus,

                'reservations' => [
                    'total' => $reservationsTotal,
                    'pending' => $pendingReservations,
                    'confirmed' => $confirmedReservations,
                    'cancelled' => $cancelledReservations,
                    'latest' => $latestReservations,
                ],

                'messages' => [
                    'total' => $messagesTotal,
                    'unread' => $unreadMessages,
                    'replied' => $repliedMessages,
                    'latest' => $latestMessages,
                ],
            ]
        ]);
    }
    public function activity()
    {
        $messages = Message::latest()->take(3)->get()->map(function ($m) {
            return [
                'type' => 'message',
                'text' => "New message from " . $m->name,
                'date' => $m->created_at
            ];
        });

        $reservations = Reservation::latest()->take(3)->get()->map(function ($r) {
            return [
                'type' => 'reservation',
                'text' => "Reservation for " . $r->number_of_people . " people",
                'date' => $r->created_at
            ];
        });

        return response()->json([
            'status' => true,
            'data' => $messages->merge($reservations)->sortByDesc('date')->values()
        ]);
    }
}
