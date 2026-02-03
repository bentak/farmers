import { collection, getDocs, limit, orderBy, query, startAfter, where } from 'firebase/firestore';
import { useCallback, useEffect, useState } from 'react';
import { db } from '../../services/firebase/firebaseConfig';

export const useMarketplace = ({ category = 'all', searchQuery = '' }) => {
  const [listings, setListings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [lastVisible, setLastVisible] = useState(null);
  const [hasMore, setHasMore] = useState(true);

  const fetchListings = async (isRefresh = false) => {
    try {
      if (!isRefresh) setLoading(true);
      
      let listingsQuery = collection(db, 'listings');
      
      // Apply filters
      const constraints = [];
      
      if (category !== 'all') {
        constraints.push(where('category', '==', category));
      }
      
      if (searchQuery) {
        constraints.push(where('title', '>=', searchQuery));
        constraints.push(where('title', '<=', searchQuery + '\uf8ff'));
      }
      
      constraints.push(where('status', '==', 'active'));
      constraints.push(orderBy('createdAt', 'desc'));
      constraints.push(limit(10));
      
      if (!isRefresh && lastVisible) {
        constraints.push(startAfter(lastVisible));
      }
      
      const q = query(listingsQuery, ...constraints);
      const querySnapshot = await getDocs(q);
      
      const newListings = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data()
      }));
      
      if (isRefresh) {
        setListings(newListings);
      } else {
        setListings(prev => [...prev, ...newListings]);
      }
      
      // Update pagination
      const lastDoc = querySnapshot.docs[querySnapshot.docs.length - 1];
      setLastVisible(lastDoc);
      setHasMore(querySnapshot.docs.length === 10);
      
    } catch (error) {
      console.error('Error fetching listings:', error);
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  };

  useEffect(() => {
    fetchListings();
  }, [category, searchQuery]);

  const handleRefresh = useCallback(() => {
    setRefreshing(true);
    setListings([]);
    setLastVisible(null);
    setHasMore(true);
    fetchListings(true);
  }, []);

  const loadMore = useCallback(() => {
    if (!loading && hasMore) {
      fetchListings();
    }
  }, [loading, hasMore]);

  return {
    listings,
    loading,
    refreshing,
    handleRefresh,
    loadMore,
    hasMore,
  };
};