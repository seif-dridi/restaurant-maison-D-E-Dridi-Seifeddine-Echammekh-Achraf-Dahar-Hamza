<?php

namespace App\Http\Controllers\admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Reservation;
use Illuminate\Support\Facades\Validator;
use Carbon\Carbon;



class AdminReservationController extends Controller
{
    //avoir tout les reservations
    public function index()
    {
        $reservations = Reservation::with('user')
            ->orderBy('created_at', 'DESC')
            ->get();

        return response()->json([
            'status' => true,
            'message' => "Reservations fetched successfully.",
            'data' => [
                'reservations' => $reservations
            ]
        ], 200);

    }
    //avoir reservation pending
    public function pending()
    {
        $reservations = Reservation::with('user')
            ->where('status', 'pending')
            ->orderBy('created_at', 'DESC')
            ->get();

        return response()->json([
            'status' => true,
            'message' => "Pending reservations fetched successfully.",
            'data' => [
                'reservations' => $reservations
            ]
        ], 200);
    }
    //avoir upcoming
    public function upcoming()
    {
        $now = Carbon::now();

        $reservations = Reservation::with('user')
            ->where('status', 'confirmed')
            ->orderBy('date', 'ASC')
            ->get()
            ->filter(function ($r) use ($now) {
                return Carbon::parse($r->date . ' ' . $r->time)->gte($now);
            })
            ->values();

        return response()->json([
            'status' => true,
            'message' => "Upcoming reservations fetched successfully.",
            'data' => [
                'reservations' => $reservations
            ]
        ], 200);
    }
    //update res 
    public function updateStatus(Request $request, $id)
    {
        $reservation = Reservation::find($id);

        if ($reservation == null) {
            return response()->json([
                'status' => false,
                'message' => "Reservation not found.",
                'data' => []
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'status' => 'sometimes|in:pending,confirmed,cancelled'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => " fix Validation error.",
                'data' => [
                    'errors' => $validator->errors()
                ]
            ], 422);
        }

        $reservation->update($request->only([
            'status',
        ]));
        $reservation->refresh();

        return response()->json([
            'status' => true,
            'message' => "Reservation updated successfully.",
            'data' => [
                'reservation' => $reservation
            ]
        ]);
    }
    public function destroy($id)
    {
        $reservation = Reservation::find($id);

        if ($reservation == null) {
            return response()->json([
                'status' => false,
                'message' => "Reservation not found.",
                'data' => []
            ], 404);
        }

        $reservation->delete();

        return response()->json([
            'status' => true,
            'message' => "Reservation deleted successfully.",
            'data' => []
        ]);
    }



}
