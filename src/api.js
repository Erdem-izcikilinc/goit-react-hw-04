import axios from "axios";

const ACCESS_KEY = "9nlfJBuZuMwUEbd3kkVQ9KCshlQafLoJlFfgwPaBCPE"; // kendi Unsplash keyini buraya yazdın mı?

export const fetchImages = async (query, page = 1) => {
  const response = await axios.get("https://api.unsplash.com/search/photos", {
    params: {
      query,
      page,
      per_page: 12,
      client_id: ACCESS_KEY,
    },
  });

  return response.data;
};
