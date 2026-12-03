import React from "react";
import IPhoneHome from "../components/IPhoneHome/IPhoneHome";
import { useDocumentMeta } from "../seo/useDocumentMeta";

const HomePage: React.FC = () => {
  useDocumentMeta();
  return <IPhoneHome />;
};

export default HomePage;
