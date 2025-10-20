import React, { useEffect, useState } from "react";
import { useLoaderData, useParams } from "react-router";
import Categorycard from "../componanats/Categorycard";

const Categorynews = () => {
  const { id } = useParams();
  const data = useLoaderData();
  const [catagorynews, setcatagorynews] = useState([]);

  // console.log(id,data);
  useEffect(() => {
    if (id == "0") {
      setcatagorynews(data);
      return;
    } else if (id == "1") {
      const fiftreddata = data.filter((news) => news.others.is_today_pick == true);
      // console.log(fiftreddata);
      setcatagorynews(fiftreddata);
    } else {
      const fiftreddata = data.filter((news) => news.category_id == id);
      console.log(fiftreddata);
      setcatagorynews(fiftreddata);
    }
  }, [id, data]);

  return (
    <div>
      <h2 className="font-bold mb-5 ">total <span className="text-secondary font-bold ">{catagorynews.length}</span> news found </h2>
      <div className="">
        <div className="grid grid-cols-1 gap-5   ">
        {
            catagorynews.map(news=> <Categorycard key={news.id} news={news}></Categorycard>)
        }
      </div>
      </div>
    </div>
  );
};

export default Categorynews;
