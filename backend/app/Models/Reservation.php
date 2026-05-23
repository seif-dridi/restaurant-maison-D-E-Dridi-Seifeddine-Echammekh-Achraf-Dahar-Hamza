<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Carbon\Carbon;


class Reservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'user_id',
        'date',
        'time',
        'number_of_people',
        'request',
        'status'
    ];

    /*RELATION AVEC USER*/
    public function user()
    {
        return $this->belongsTo(User::class);
    }

    /*ACCESSOR: DATETIME COMBINÉ*/
    public function getDateTimeAttribute()
    {
        return Carbon::parse($this->date . ' ' . $this->time);
    }

    /*CHECK: réservation passée*/
    public function getIsPastAttribute()
    {
        return $this->date_time->lt(Carbon::now());
    }

    /*CHECK: réservation future*/
    public function getIsUpcomingAttribute()
    {
        return $this->date_time->gte(Carbon::now());
    }

    /*CHECK: pending*/
    public function getIsPendingAttribute()
    {
        return $this->status === 'pending';
    }
}
