import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useCallback, useMemo, useState } from "react";
import { Link } from "react-router";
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

const columns = [
  {
    name: "name",
    headerName: "test",
    sort: true,
  },
  {
    name: "createdAt",
    headerName: "created at",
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

const apiClient = new APIClient("items");
const TestTable = () => {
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
    () => ["categories", page, sort, filters, debouncedSearch],
    [page, sort, filters, debouncedSearch]
  );

  const { data, isLoading } = useQuery({
    queryKey,
    queryFn: () => apiClient.getAll({ page, sort, filters, limit: 10, search }),
    keepPreviousData: true,
  });

  const queryClient = useQueryClient();

  const [isUpdate, setIsUpdate] = useState(false);

  const addNewUser = useMutation({
    mutationKey: queryKey,
    mutationFn: (data) => apiClient.addData({ data }),
  });
  const updateUser = useMutation({
    mutationKey: queryKey,
    mutationFn: (data) => apiClient.updateData({ id: isUpdate?.id, data }),
  });

  const formik = useFormik({
    enableReinitialize: true,
    initialValues: {
      name: isUpdate.name || "",
    },
    validationSchema: yup.object({
      name: yup.string().min(2, "Name must be at least 2 characters"),
    }),
    onSubmit: (values) => {
      (isUpdate ? updateUser : addNewUser).mutate(values, {
        onSuccess: () => {
          formik.resetForm();
          queryClient.invalidateQueries({ queryKey: ["items"] });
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
        buttonProps={{ isSending: addNewUser.isPending }}
        header={"Add City"}
        isUpdate={isUpdate}
        oncancel={handleCancelForm}
      >
        <Input
          placeholder={"Enter name"}
          title={"Name"}
          name="name"
          value={formik.values.name}
          onChange={formik.handleChange}
          errorText={formik.touched.name && formik.errors.name}
        />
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
        deleteEndPoint="cities/bulk-delete/"
        queryKey={"citiesQueryKey"}
        heading={"cities"}
        setSearch={setSearch}
        returnRow={setIsUpdate}
        selectable
      >
        <Filters filters={filters} setFilters={setFilters} />
      </Table>
    </div>
  );
};

export default TestTable;
