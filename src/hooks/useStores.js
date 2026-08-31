// This file will contain custom Tanstack Query hooks related to stores
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import {
  getStoreDetails,
  getStoreCount,
  searchStores,
  getCitiesByCollection,
  bookAppointment,
  getReviews,
  getFullReview,
  bridalbookingstep1,
   bridalbookingstep2,
   privateVisitstep1,
   privateVisitstep2,
  waitingListSubmit,
  increaseLikeCount,
  getSoulmateStores,
  getCelesteStores,
  getEnchantedCollectionStores,
  updateStoreUserDetails,
  getStores,
  getRhythmStores,
  increaseDislikeCount,
  getLikeDislikeCount
} from '../api/stores';

// Custom hook to fetch stores
export const useFetchStores = () => {
  return useQuery({
    queryKey: ['stores'], // Unique key for this query
    queryFn: getStores, // The function that fetches the data
  });
};

// Hook for fetching store details
export const useStoreDetails = (storeCode, city = '') => {
  return useQuery({
    queryKey: ['storeDetails', storeCode, city],
    queryFn: () => getStoreDetails(storeCode, city),
    enabled: !!storeCode,
  });
};

// Hook for fetching store count
export const useStoreCount = () => {
  return useQuery({
    queryKey: ['storeCount'],
    queryFn: getStoreCount,
  });
};

// Hook for searching stores
export const useSearchStores = (searchValue) => {
  return useQuery({
    queryKey: ['searchStores', searchValue],
    queryFn: () => searchStores(searchValue),
    enabled: !!searchValue,
  });
};

// Hook for fetching cities by collection
export const useCitiesByCollection = (collectionName) => {
  return useQuery({
    queryKey: ['citiesByCollection', collectionName],
    queryFn: () => getCitiesByCollection(collectionName),
    enabled: !!collectionName,
  });
};

// Hook for booking an appointment
export const useBookAppointment = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: bookAppointment,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['storeDetails'] });
    },
  });
};

// hook for bridal booking form submission step 1
export const useBbridalBookingstep1 = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: bridalbookingstep1,
  });
};

// hook for bridal booking form submission step 1
export const useBbridalBookingstep2 = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: bridalbookingstep2,
  });
};

// hook for Private Visit form submission step 1
export const usePrivateVisitstep1 = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: privateVisitstep1,
  });
};

// hook for Private Visit form submission step 2
export const usePrivateVisitstep2 = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: privateVisitstep2,
  });
};

// hook for waiting list submission
export const useWaitlistSubmit = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: waitingListSubmit,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['waitlist'] });
    },
  });
};

// Hook for fetching reviews
export const useReviews = () => {
  return useQuery({
    queryKey: ['reviews'],
    queryFn: getReviews,
  });
};

// Hook for fetching full review
export const useFullReview = () => {
  return useQuery({
    queryKey: ['fullReview'],
    queryFn: getFullReview,
  });
};

// Hook for fetching like count
export const useLikeDislikeCount = () => {
  return useQuery({
    queryKey: ['likeDislikeCount'],
    queryFn: getLikeDislikeCount,
  });
};



// Hook for increasing like count
export const useIncreaseLikeCount = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: increaseLikeCount,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['likeCount'] });
    },
  });
};
export const useIncreaseDislikeCount = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: increaseDislikeCount,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['increaseDislikeCount'] });
    },
  });
};
// Hook for fetching soulmate stores
export const useSoulmateStores = (city) => {
  return useQuery({
    queryKey: ['soulmateStores', city],
    queryFn: () => getSoulmateStores(city),
  });
};

// Hook for fetching soulmate stores
export const useRhythmStores = (city) => {
  return useQuery({
    queryKey: ['useRhythmStores', city],
    queryFn: () => getRhythmStores(city),

  });
};

// Hook for fetching celeste stores
export const useCelesteStores = (city) => {
  return useQuery({
    queryKey: ['celesteStores', city],
    queryFn: () => getCelesteStores(city),

  });
};

// Hook for fetching enchanted collection stores
export const useEnchantedCollectionStores = (city) => {
  return useQuery({
    queryKey: ['enchantedCollectionStores', city],
    queryFn: () => getEnchantedCollectionStores(city),
  });
};

// Hook for updating store user details
export const useUpdateStoreUserDetails = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: ({ mobileNo, name , pageName}) => updateStoreUserDetails(mobileNo, name, pageName),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['storeDetails'] });
    },
  });
}; 