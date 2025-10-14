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
import SelectInputApi from "../../../../components/inputs/SelectInputApi"; // ✅ For selecting type
import { imageUrl } from "./../../../../utils/axios"; // ✅ To display image URLs

const columns = [
  {
    name: "image",
    headerName: "Image",
    getCell: ({ row }) =>
      row.image ? (
        <img
          src={
            row.image.startsWith("http") ? row.image : `${imageUrl}${row.image}`
          }
          alt={row.name}
          style={{
            width: "60px",
            height: "60px",
            objectFit: "cover",
            borderRadius: "8px",
          }}
        />
      ) : (
        "—"
      ),
  },
  {
    name: "name",
    headerName: "Name",
    sort: true,
  },
  {
    name: "price",
    headerName: "Price",
    sort: true,
  },
  {
    name: "typeId",
    headerName: "Type",
    getCell: ({ row }) => row?.typeId?.name || "—",
  },
  {
    name: "createdAt",
    headerName: "Created At",
    getCell: ({ row, isCustomPopUpOpen, setIsCustomPopUpOpen }) => {
      return isCustomPopUpOpen ? (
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
      );
    },
    sort: true,
  },
  {
    name: "option",
    headerName: "Options",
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

const apiClient = new APIClient("items");

const ItemTable = () => {
  const [page, setPage] = useState(1);
  const [sort, setSort] = useState({});
  const [selectedItems, setSelectedItems] = useState(new Set());
  const [filters, setFilters] = useState({
    from: "",
    to: "",
    createdBy: "",
  });
  const [search, setSearch] = useState("");
  const [debouncedSearch] = useDebounce(search, 1000);

  const queryKey = useMemo(
    () => ["items", page, sort, filters, debouncedSearch],
    [page, sort, filters, debouncedSearch]
  );

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: () => apiClient.getAll({ page, sort, filters, limit: 10, search }),
    keepPreviousData: true,
  });

  const queryClient = useQueryClient();
  const [isUpdate, setIsUpdate] = useState(false);

  const addNewItem = useMutation({
    mutationKey: queryKey,
    mutationFn: (data) => apiClient.addData({ data, isFormData: true }),
  });

  const updateItem = useMutation({
    mutationKey: queryKey,
    mutationFn: (data) =>
      apiClient.updateData({ id: isUpdate?._id, data, isFormData: true }),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: isUpdate.name || "",
      price: isUpdate.price || "",
      typeId: isUpdate.typeId || null,
      image: null,
      previewImage:
        isUpdate?.image &&
        (isUpdate.image.startsWith("http")
          ? isUpdate.image
          : `${imageUrl}${isUpdate.image}`),
    },
    validationSchema: yup.object({
      name: yup.string().required("Name is required"),
      price: yup.string().required("Price is required"),
      typeId: yup.mixed().required("Type is required"),
    }),
    onSubmit: (values) => {
      const formData = new FormData();
      formData.append("name", values.name);
      formData.append("price", values.price);
      formData.append("typeId", values.typeId?._id || values.typeId);
      if (values.image instanceof File) formData.append("image", values.image);

      (isUpdate ? updateItem : addNewItem).mutate(formData, {
        onSuccess: () => {
          formik.resetForm();
          queryClient.invalidateQueries({ queryKey: ["items"] });
          setIsUpdate(false);
        },
      });
    },
  });

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      formik.setFieldValue("image", file);
      formik.setFieldValue("previewImage", URL.createObjectURL(file));
    }
  };

  const handleCancelForm = useCallback(() => {
    setIsUpdate(false);
    formik.resetForm();
  }, [formik]);

  return (
    <div className="table-with-form-container">
      <FormContainer
        onSubmit={formik.handleSubmit}
        buttonProps={{
          isSending: addNewItem.isPending || updateItem.isPending,
        }}
        header={isUpdate ? "تحديث منتج" : "اضافة منتج جديد"}
        isUpdate={isUpdate}
        oncancel={handleCancelForm}
      >
        {/* ✅ Type */}
        <SelectInputApi
          label="Type"
          placeholder="Select a type..."
          endPoint="types"
          queryKey="types"
          optionLabel={(opt) => opt.name}
          value={formik.values.typeId?.name}
          onChange={(opt) => formik.setFieldValue("typeId", opt)}
          onIgnore={() => formik.setFieldValue("typeId", null)}
          errorText={formik.touched.typeId && formik.errors.typeId}
        />

        {/* ✅ Name */}
        <Input
          placeholder={"Enter name"}
          title={"Name"}
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          errorText={formik.touched.name && formik.errors.name}
        />

        {/* ✅ Price */}
        <Input
          placeholder={"Enter price"}
          title={"Price"}
          name="price"
          value={formik.values.price}
          onChange={formik.handleChange}
          errorText={formik.touched.price && formik.errors.price}
        />

        {/* ✅ Image Upload */}
        <div className="form-image-upload">
          <label className="title">Image</label>
          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
            style={{ display: "block", marginBottom: "10px" }}
          />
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
        </div>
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
        delelteEndPoint="items"
        queryKey={"items"}
        heading={"المنتجات"}
        setSearch={setSearch}
        returnRow={setIsUpdate}
        selectable
      >
        <Filters filters={filters} setFilters={setFilters} />
      </Table>
    </div>
  );
};

export default ItemTable;
