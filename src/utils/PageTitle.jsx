import { useEffect } from "react";

const PageTitle = ({ title }) => {
  useEffect(() => {
    document.title = `${title} - Garden Talks`;
  }, [title]);

  return null;
};

export default PageTitle;
