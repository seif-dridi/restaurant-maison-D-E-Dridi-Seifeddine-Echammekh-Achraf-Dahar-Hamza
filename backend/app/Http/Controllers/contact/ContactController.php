<?php

namespace App\Http\Controllers\contact;

use App\Http\Controllers\Controller;
use App\Mail\ContactEmail;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Validator;
use App\Models\Message;

class ContactController extends Controller
{
    /*client*/
    public function clientMessages($email)
    {
        return Message::where('email', $email)
            ->orderBy('created_at', 'desc')
            ->get();
    }
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required',
            'email' => 'required',
            'subject' => 'sometimes',
            'message' => 'required'
        ]);

        if ($validator->fails()) {
            return response()->json([
                'status' => false,
                'message' => "Please fix the validation errors.",
                'data' => [
                    'errors' => $validator->errors()
                ]
            ], 422);
        }
        $message = Message::create([
            'user_id' => auth()->id(),
            'name' => $request->name,
            'email' => $request->email,
            'subject' => $request->subject,
            'message' => $request->message,
            'status' => 'unread'
        ]);

        $mailData = [
            'name' => $request->name,
            'email' => $request->email,
            'subject' => $request->subject,
            'message' => $request->message,
        ];

        Mail::to('admin@example.com')->send(new ContactEmail($mailData));
        return response()->json([
            'status' => true,
            'message' => "Thanks for contacting us.",

        ], 200);

    }

    /*admin*/
    public function adminIndex()
    {
        return Message::whereIn('status', ['unread', 'read'])
            ->latest()
            ->get();
    }
    public function markAsRead($id)
    {
        $message = Message::findOrFail($id);
        $message->status = 'read';
        $message->save();

        return response()->json(['status' => true]);
    }

    public function reply(Request $request, $id)
    {
        $request->validate([
            'response' => 'required'
        ]);

        $msg = Message::findOrFail($id);

        $msg->update([
            'status' => 'replied',
            'response' => $request->response
        ]);




        return response()->json(['status' => true]);
    }
    public function destroy($id)
    {
        Message::destroy($id);

        return response()->json([
            'status' => true,
            'message' => "Deleted successfully"
        ]);
    }
}
