import java.util.*;

public class SecondLargest {
    
    /**
     * Finds the second largest unique number in an array
     * Time Complexity: O(n)
     * Space Complexity: O(1)
     * 
     * Approach:
     * - Use two variables to track largest and second largest
     * - Single pass through array
     * - Skip duplicates by checking if current != largest
     */
    public static int findSecondLargest(int[] nums) {
        if (nums.length < 2) return -1;
        
        int largest = Integer.MIN_VALUE;
        int secondLargest = Integer.MIN_VALUE;
        
        for (int num : nums) {
            if (num > largest) {
                secondLargest = largest;
                largest = num;
            } else if (num > secondLargest && num != largest) {
                secondLargest = num;
            }
        }
        
        return secondLargest == Integer.MIN_VALUE ? -1 : secondLargest;
    }
    
    public static void main(String[] args) {
        // Test cases
        int[] test1 = {3, 5, 2, 5, 6, 6, 1};
        int[] test2 = {7, 7, 7};
        int[] test3 = {1, 2};
        int[] test4 = {5};
        
        System.out.println("Input: " + Arrays.toString(test1) + " -> Output: " + findSecondLargest(test1)); // 5
        System.out.println("Input: " + Arrays.toString(test2) + " -> Output: " + findSecondLargest(test2)); // -1
        System.out.println("Input: " + Arrays.toString(test3) + " -> Output: " + findSecondLargest(test3)); // 1
        System.out.println("Input: " + Arrays.toString(test4) + " -> Output: " + findSecondLargest(test4)); // -1
    }
}