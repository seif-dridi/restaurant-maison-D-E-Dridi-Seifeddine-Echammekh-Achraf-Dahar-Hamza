<?php

namespace App\Http\Controllers\Client;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use App\Models\Reservation;
use Illuminate\Support\Facades\Validator;
use Carbon\Carbon;


class ReservationController extends Controller
{
    // VOIR RESERVATIONS (PAST / UPCOMING / PENDING)
   public function index(Request $request)
{
    $reservations = Reservation::where('user_id', $request->user()->id)
        ->orderBy('date', 'ASC')
        ->get();

    return response()->json([
        'status' => true,
        'message' => "My reservations fetched successfully.",
        'data' => [
            'reservations' => $reservations
        ]
    ]);
}
    //creer reservation
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'date' => 'required|date|after_or_equal:today',
            'time' => 'required',
            'number_of_people' => 'required|integer|min:1',
            'request' => 'nullable|string'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => "Validation error.",
                'data' => [
                    'errors' => $validator->errors()
                ]
            ], 422);
        }

        $reservation = new Reservation();

        $reservation->user_id = $request->user()->id;
        $reservation->date = $request->date;
        $reservation->time = $request->time;
        $reservation->number_of_people = $request->number_of_people;
        $reservation->request = $request->input('request');
        $reservation->status = 'pending';

        $reservation->save();

        return response()->json([
            'status' => true,
            'message' => "Reservation created successfully.",
            'data' => [
                'reservation' => $reservation
            ]
        ]);
    }
    //cancel reservation
    public function cancel($id, Request $request)
    {
        $reservation = Reservation::where('id', $id)
            ->where('user_id', $request->user()->id)
            ->first();

        if ($reservation == null) {
            return response()->json([
                'status' => false,
                'message' => "Reservation not found.",
                'data' => []
            ], 404);
        }

        $reservation->status = 'cancelled';
        $reservation->save();

        return response()->json([
            'status' => true,
            'message' => "Reservation cancelled successfully.",
            'data' => [
                'reservation' => $reservation
            ]
        ]);
    }



}
