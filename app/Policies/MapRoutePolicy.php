<?php

namespace App\Policies;

use App\Models\MapRoute;
use App\Models\User;

class MapRoutePolicy
{
    public function viewAny(User $user): bool
    {
        return true;
    }

    public function view(User $user, MapRoute $mapRoute): bool
    {
        return $mapRoute->user_id === $user->id;
    }

    public function create(User $user): bool
    {
        return true;
    }

    public function update(User $user, MapRoute $mapRoute): bool
    {
        return $mapRoute->user_id === $user->id;
    }

    public function delete(User $user, MapRoute $mapRoute): bool
    {
        return $mapRoute->user_id === $user->id;
    }
}
