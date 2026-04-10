<?php

namespace App\Services;

use Illuminate\Http\RedirectResponse;

class ResponseService
{
    public static function successResponse(string $message = "Success")
    {
        return redirect()->back()->with('success', $message);
    }

    public static function successRedirectResponse(string $path, string $message = "Success", $id = null): RedirectResponse
    {
        if (is_null($id)) {
            return redirect()->route($path)->with('success', $message);
        }

        return redirect()->route($path, $id)->with('success', $message);
    }

    public static function warningResponse(string $message)
    {
        return redirect()->back()->with('warning', $message);
    }

    public static function errorResponse($e = null)
    {
        logger()->error($e?->getMessage());
        if ($e?->getCode() == 23000) {
            return redirect()->back()->with('warning', 'Cannot delete because data is associated with other data');
        }
        return redirect()->back()->with('error', 'error')->send();
    }
}
