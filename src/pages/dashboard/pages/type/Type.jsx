import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo, useState } from "react";
import { useDebounce } from "use-debounce";
import PopUp from "../../../../components/popup/PopUp";
import dateFormatter from "./../../../../utils/dateFormatter";
import APIClient from "./../../../../utils/ApiClient";

import Table from "../../../../components/table/Table";
import Filters from "./Filters";
import { useFormik } from "formik";
import * as yup from "yup";
import FormContainer from "../../../../components/formContainer/FormContainer";
import Input from "../../../../components/inputs/Input";
import { imageUrl } from "../../../../utils/axios";
console.log(imageUrl);
const columns = [
  {
    name: "image",
    headerName: "image",
    getCell: ({ row }) =>
      row.image ? (
        <img
          src={
            row.image.startsWith("http")
              ? row.image
              : `${imageUrl}/${row.image}`
          }
          alt={row.name}
          style={{
            width: 50,
            height: 50,
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />
      ) : (
        <span style={{ color: "#999" }}>No image</span>
      ),
  },
  {
    name: "name",
    headerName: "name",
    sort: true,
  },
  {
    name: "createdAt",
    headerName: "created at",
    getCell: ({ row, isCustomPopUpOpen, setIsCustomPopUpOpen }) =>
      isCustomPopUpOpen ? (
        <PopUp
          isOpen={isCustomPopUpOpen}
          onClose={() => setIsCustomPopUpOpen(false)}
        >
          <p>{dateFormatter(row.createdAt, "fullDate")}</p>
        </PopUp>
      ) : (
        <p onClick={() => setIsCustomPopUpOpen(true)}>
          {dateFormatter(row.createdAt, "justYear")}
        </p>
      ),
    sort: true,
  },
  {
    name: "updatedAt",
    headerName: "updatedAt",
    getCell: ({ row }) => dateFormatter(row.updatedAt, "justYear"),
    hidden: true,
    sort: true,
  },
  {
    name: "option",
    headerName: "options",
    getCell: ({ row, setSelectedItems, setIsPopUpOpen, returnRow }) => (
      <>
        <i
          onClick={() => {
            setIsPopUpOpen(true);
            setSelectedItems(new Set([row._id]));
          }}
          className="fa-solid fa-trash-can"
          title="delete"
        />
        <i
          className="fa-solid fa-pen-to-square icon-edit"
          title="update"
          onClick={() => returnRow(row)}
        />
      </>
    ),
  },
];

const apiClient = new APIClient("types");

const TypeTable = () => {
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState({});
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [filters, setFilters] = useState({ from: "", to: "", createdBy: "" });
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 1000);

  const queryKey = useMemo(
    () => ["types", page, sort, filters, debouncedSearch],
    [page, sort, filters, debouncedSearch]
  );

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: () => apiClient.getAll({ page, sort, filters, limit: 10, search }),
    keepPreviousData: true,
  });

  const queryClient = useQueryClient();
  const [isUpdate, setIsUpdate] = useState(false);

  const addType = useMutation({
    mutationKey: queryKey,
    mutationFn: (formData) =>
      apiClient.addData({ data: formData, isFormData: true }),
  });

  const updateType = useMutation({
    mutationKey: queryKey,
    mutationFn: (formData) =>
      apiClient.updateData({
        id: isUpdate?._id,
        data: formData,
        isFormData: true,
      }),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: isUpdate.name || "",
      image: null,
      previewImage:
        isUpdate?.image &&
        (isUpdate.image.startsWith("http")
          ? isUpdate.image
          : `${imageUrl}${isUpdate.image}`),
    },
    validationSchema: yup.object({
      name: yup.string().min(2, "Name must be at least 2 characters"),
    }),
    onSubmit: (values) => {
      const formData = new FormData();
      formData.append("name", values.name);
      if (values.image) formData.append("image", values.image);

      console.log(isUpdate);
      (isUpdate ? updateType : addType).mutate(formData, {
        onSuccess: () => {
          formik.resetForm();
          queryClient.invalidateQueries({ queryKey: ["types"] });
          setIsUpdate(false);
        },
      });
    },
  });

  const handleCancelForm = useCallback(() => {
    setIsUpdate(false);
    formik.resetForm();
  }, [formik]);

  return (
    <div className="table-with-form-container">
      <FormContainer
        onSubmit={formik.handleSubmit}
        buttonProps={{ isSending: addType.isPending || updateType.isPending }}
        header={isUpdate ? "تحديث صنف" : "اضافة صنف جديد"}
        isUpdate={isUpdate}
        oncancel={handleCancelForm}
      >
        <Input
          placeholder="Enter name"
          title="Name"
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          errorText={formik.touched.name && formik.errors.name}
        />

        <Input
          title="Image"
          name="image"
          type="file"
          accept="image/*"
          onChange={(e) => {
            const file = e.target.files[0];
            formik.setFieldValue("image", file);
            formik.setFieldValue("previewImage", URL.createObjectURL(file));
          }}
        />
        {console.log(formik.values.previewImage)}

        {formik.values.previewImage && (
          <img
            src={formik.values.previewImage}
            alt="Preview"
            style={{
              width: "100px",
              height: "100px",
              objectFit: "cover",
              borderRadius: "8px",
            }}
          />
        )}
      </FormContainer>

      <Table
        colmuns={columns}
        loading={isLoading}
        currentPage={page}
        setPage={setPage}
        data={data?.data}
        dataLength={data?.totalCount}
        setSort={setSort}
        selectedItems={selectedItems}
        setSelectedItems={setSelectedItems}
        delelteEndPoint="types"
        queryKey={"types"}
        heading={"الاصناف"}
        setSearch={setSearch}
        returnRow={setIsUpdate}
        selectable
      >
        <Filters filters={filters} setFilters={setFilters} />
      </Table>
    </div>
  );
};

export default TypeTable;
