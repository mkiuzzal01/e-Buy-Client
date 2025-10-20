import React, { useEffect, useState } from "react";
import useAxiosPublic from "../../../Hooks/useAxiosPublic";
import ProductCard from "../../Share/ProductCard";
import Loading from "../../Share/Loading";
import Filter_Modal from "../../Share/Filter_Modal";
import { FaArrowLeftLong, FaArrowRightLong } from "react-icons/fa6";
import useAuth from "../../../Hooks/useAuth";
import { Helmet } from "react-helmet-async";

const Shop = () => {
  const { setLoading, loading } = useAuth();
  const axiosPublic = useAxiosPublic();
  const [isOpen, setIsOpen] = useState(false);
  const [filter, setFilter] = useState({});
  const [sort, setSort] = useState("");
  const [search, setSearch] = useState("");
  const [products, setProducts] = useState([]);
  const [itemsPerPage, setItemsPerPage] = useState(8);
  const [totalDocuments, setTotalDocuments] = useState(0);
  const [currentPage, setCurrentPage] = useState(1);

  useEffect(() => {
    const getData = async () => {
      setLoading(true);
      const queryString = new URLSearchParams({
        search,
        filter: JSON.stringify(filter),
        sort,
        page: currentPage,
        size: itemsPerPage,
      }).toString();

      try {
        const { data } = await axiosPublic.get(`/Products?${queryString}`);
        setProducts(data.data);
        setTotalDocuments(data.totalDocuments);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    };
    getData();
  }, [itemsPerPage, currentPage, search, sort, filter]);

  const handleSort = (range) => {
    setSort(range);
  };

  const handleSearch = (e) => {
    e.preventDefault();
    const form = e.target;
    const searchValue = form.search.value;
    setSearch(searchValue);
  };

  const numberOfPages = Math.ceil(totalDocuments / itemsPerPage);
  const pages = [...Array(numberOfPages).keys()].map((element) => element + 1);

  const handlePagination = (value) => {
    setCurrentPage(value);
  };

  if (loading) return <Loading></Loading>;


  return null;
};

export default Shop;
