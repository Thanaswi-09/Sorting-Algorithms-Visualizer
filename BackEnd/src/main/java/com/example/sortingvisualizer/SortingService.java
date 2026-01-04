package com.example.sortingvisualizer;

import java.util.ArrayList;
import java.util.List;

public class SortingService {

    public List<int[]> bubbleSort(int[] arr) {
        List<int[]> steps = new ArrayList<>();
        int n = arr.length;

        for (int i = 0; i < n; i++) {
            for (int j = 0; j < n - i - 1; j++) {
                if (arr[j] > arr[j + 1]) {
                    int temp = arr[j];
                    arr[j] = arr[j + 1];
                    arr[j + 1] = temp;
                    steps.add(arr.clone());
                }
            }
        }
        return steps;
    }
}
