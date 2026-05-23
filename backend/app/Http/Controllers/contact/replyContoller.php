<?php

namespace App\Http\Controllers\contact;

use App\Http\Controllers\Controller;
use App\Mail\ReplyMail;
use App\Models\Message;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;

class replyContoller extends Controller
{
    public function reply(Request $request, $id)
    {


        $request->validate([
            'response' => 'required|string'
        ]);

        $message = Message::findOrFail($id);

        // update DB
        $message->update([
            'status' => 'replied',
            'response' => $request->response
        ]);

        // send email via Mailtrap
        Mail::to($message->email)->send(new ReplyMail($message));

        return response()->json([
            'status' => true,
            'message' => 'Reply sent successfully'
        ]);
    }
}
