class Solution {
    public int[] sortedSquares(int[] nums) {

        int n = nums.length;

        ArrayList<Integer>arr1 = new ArrayList<>();
        ArrayList<Integer>arr2 = new ArrayList<>();
        ArrayList<Integer>ans = new ArrayList<>();

        for(int i = 0 ; i<n ; i++){
            if(nums[i] < 0){
                arr1.add(nums[i]);
            }
            else{
                arr2.add(nums[i]);
            }
        }

        for(int i = 0 ; i<arr1.size() ; i++){
            arr1.set(i, arr1.get(i)*arr1.get(i));
        }
        
        for(int i = 0 ; i<arr2.size() ; i++){
            arr2.set(i, arr2.get(i)*arr2.get(i));
        }

        int arr1Len = arr1.size();
        int arr2Len = arr2.size();

        int i = arr1Len-1 ; 
        int j = 0;

        while(i >= 0 && j < arr2Len){

            if(arr1.get(i) > arr2.get(j)){
                ans.add(arr2.get(j));
                j++;
            }
            else{
                ans.add(arr1.get(i));
                i--;
            }
        }

        while(i >= 0){
            ans.add(arr1.get(i));
            i--;
        }

        while(j < arr2Len){
            ans.add(arr2.get(j));
            j++;
        }


        return ans.stream().mapToInt(Integer::intValue).toArray();
        
    }
}