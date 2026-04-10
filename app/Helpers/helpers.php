<?php 


if (!function_exists('paginateResponse')) {
    function paginateResponse($data, $appends = [])
    {
        $perPage = request()->input('perpage', 10);
        $data = $data->paginate($perPage);

        if (!empty($appends)) {
            $appends = (array) $appends;

            $data->getCollection()->each(function ($item) use ($appends) {
                $item->append($appends);
            });
        }

        return [
            'items' => $data->items(),
            'pagination' => [
                'total' => $data->total(),
                'total_pages' => ceil($data->total() / $data->perPage()),
                'per_page' => $data->perPage(),
                'prev_page' => !$data->onFirstPage() ? $data->currentPage() - 1 : false,
                'current_page' => $data->currentPage(),
                'next_page' => !$data->onLastPage() ? $data->currentPage() + 1 : false,
                'last_page' => $data->lastPage(),
                'from' => $data->firstItem(),
                'to' => $data->lastItem(),
                'has_more_pages' => $data->hasMorePages(),
            ],
        ];
    }
}