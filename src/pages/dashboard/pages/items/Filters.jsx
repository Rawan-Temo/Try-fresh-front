import ConfrimAndRestBtns from "../../../../components/tableFilters/ConfrimAndRestBtns";
import InputsContainer from "../../../../components/tableFilters/InputsContainer";
import { useFormik } from "formik";
import Input from "../../../../components/inputs/Input";

const Filters = ({ filters, setFilters }) => {
  const formik = useFormik({
    initialValues: filters,
  });

  return (
    <>
      <InputsContainer>
        <Input title="test filter" />
      </InputsContainer>
      <InputsContainer>
        <Input title="test filter" />
        <Input title="test filter" />
        <Input title="test filter" />
      </InputsContainer>
      <ConfrimAndRestBtns
        values={formik.values}
        resetForm={formik.resetForm}
        setFilters={setFilters}
      />
    </>
  );
};

export default Filters;
