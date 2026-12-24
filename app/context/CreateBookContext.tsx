"use client";

import {
  createContext,
  useContext,
  useState,
  type ReactNode,
} from "react";

type CoverStyle = "classic" | "linen" | "travel";

type BookData = {
  coverStyle: CoverStyle;
  title: string;
  subtitle: string;
  layout: string;
  format: string;
  photos: string[];
};

type CreateBookContextType = {
  book: BookData;

  setCoverStyle: (value: CoverStyle) => void;
  setTitle: (value: string) => void;
  setSubtitle: (value: string) => void;
  setLayout: (value: string) => void;
  setFormat: (value: string) => void;
  setPhotos: (value: string[]) => void;

  resetBook: () => void;
};

const initialBook: BookData = {
  coverStyle: "classic",
  title: "Our Adventures",
  subtitle: "Memories worth keeping",
  layout: "four-photos",
  format: "portrait",
  photos: [],
};

const CreateBookContext =
  createContext<CreateBookContextType | null>(null);

export function CreateBookProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [book, setBook] = useState<BookData>(initialBook);

  const setCoverStyle = (value: CoverStyle) => {
    setBook((prev) => ({
      ...prev,
      coverStyle: value,
    }));
  };

  const setTitle = (value: string) => {
    setBook((prev) => ({
      ...prev,
      title: value,
    }));
  };

  const setSubtitle = (value: string) => {
    setBook((prev) => ({
      ...prev,
      subtitle: value,
    }));
  };

  const setLayout = (value: string) => {
    setBook((prev) => ({
      ...prev,
      layout: value,
    }));
  };

  const setFormat = (value: string) => {
    setBook((prev) => ({
      ...prev,
      format: value,
    }));
  };

  const setPhotos = (value: string[]) => {
    setBook((prev) => ({
      ...prev,
      photos: value,
    }));
  };

  const resetBook = () => {
    setBook(initialBook);
  };

  return (
    <CreateBookContext.Provider
      value={{
        book,
        setCoverStyle,
        setTitle,
        setSubtitle,
        setLayout,
        setFormat,
        setPhotos,
        resetBook,
      }}
    >
      {children}
    </CreateBookContext.Provider>
  );
}

export function useCreateBook() {
  const context = useContext(CreateBookContext);

  if (!context) {
    throw new Error(
      "useCreateBook must be used inside CreateBookProvider"
    );
  }

  return context;
}