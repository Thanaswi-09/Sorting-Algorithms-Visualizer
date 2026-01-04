package com.example.sortingvisualizer;

import java.util.List;

import org.springframework.web.bind.annotation.*;

@RestController
@CrossOrigin(origins = "*")
public class SortController {

    SortingService service = new SortingService();

    @PostMapping("/bubble-sort")
    public List<int[]> bubbleSort(@RequestBody int[] arr) {
        return service.bubbleSort(arr);
    }
}

