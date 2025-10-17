import { createClient } from "contentful";
import { useEffect, useState } from "react";

const client = createClient({
  space: "9sfvoxd9svdw",
  environment: "master",
  accessToken: import.meta.env.VITE_ACCESS_TOKEN,
});

const useGetProjects = () => {
  const [loading, setLoading] = useState(false);
  const [projects, setProjects] = useState([]);

  const getData = async () => {
    setLoading(true);
    try {
      const response = await client.getEntries({ content_type: "projects" });
      const projects = response.items.map((item) => {
        const { title, url, image } = item.fields;
        const id = item.sys.id;
        const img = image?.fields?.file?.url;
        return { title, url, id, img };
      });
      setProjects(projects);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return { loading, projects };
};

export default useGetProjects;
