import { Formik } from "formik";
import * as Yup from "yup";

import { ReactComponent as ChooseTariffIcon } from "../../../resources/icons/buyPage/chooseTariffIcon.svg";
import { ReactComponent as LinkIcon } from "../../../resources/icons/buyPage/linkIcon.svg";
import { ReactComponent as FileIcon } from "../../../resources/icons/buyPage/fileIcon.svg";

import Checkbox from "../../inputs/checkbox/Checkbox";
import MainButton from "../../buttons/mainButton/MainButton";
import AuthLink from "../../links/authLink/AuthLink";
import InputSelect from "../../inputs/select/Select";
import AuthLabel from "../../labels/authLabel/AuthLabel";
import Paper from "../../paper/Paper";
import AuthInput from "../../inputs/authInput/AuthInput";
import TextSubtitle from "../../texts/textSubtitle/TextSubtitle";
import UploadFileButton from "../../buttons/uploadFileButton/UploadFileButton";

const initialValues = {
    tariff: "",
    fileUrl: "",
    file: "",
    confirm: true,
};

const validationSchema = Yup.object({
    tariff: Yup.object().required("Выберите тариф"),
    file: Yup.string().test(
        "file",
        "Введите URL файла или загрузите файл",
        function (value) {
            if (this.parent.fileUrl || value) {
                return true;
            }

            return false;
        }
    ),
    fileUrl: Yup.string().test(
        "file",
        "Введите URL файла или загрузите файл",
        function (value) {
            if (this.parent.file?.length || value?.length) {
                return true;
            }

            return false;
        }
    ),
    confirm: Yup.boolean().oneOf([true], "Подтвердите согласие"),
});

const errorStyle = {
    marginLeft: "12px",
};

const OrderForm = () => {
    return (
        <Formik
            initialValues={initialValues}
            validationSchema={validationSchema}
            onSubmit={(values, { setSubmitting }) => {
                console.log(values);

                setSubmitting(false);
            }}
        >
            {({
                isSubmitting,
                handleSubmit,
                setFieldValue,
                handleChange,
                handleBlur,
                values,
                errors,
                touched,
            }) => (
                <form onSubmit={handleSubmit}>
                    <Paper
                        color="dark"
                        style={{
                            display: "block",
                            paddingTop: "5px",
                        }}
                    >
                        <AuthLabel icon={<ChooseTariffIcon />}>
                            Выберите тариф
                        </AuthLabel>

                        <InputSelect
                            placeholder={"Выберите тариф"}
                            value={values.tariff}
                            onChange={(e) => {
                                setFieldValue("tariff", e);
                            }}
                            onBlur={handleBlur}
                            name="tariff"
                            options={[
                                { value: "jabber", label: "Jabber" },
                                {
                                    value: "telegram",
                                    label: "Telegram",
                                },
                            ]}
                        />

                        <TextSubtitle color="error" style={errorStyle}>
                            {touched.tariff && errors.tariff}
                        </TextSubtitle>
                    </Paper>

                    <Paper
                        color="dark"
                        style={{
                            display: "block",
                            paddingTop: "5px",
                        }}
                    >
                        <AuthLabel icon={<LinkIcon />}>URL Файла</AuthLabel>
                        <div
                            style={{
                                display: "flex",
                                gap: "10px",
                            }}
                        >
                            <AuthInput
                                style={{ height: "40px" }}
                                name="fileUrl"
                                onChange={handleChange}
                                onBlur={handleBlur}
                                value={values.fileUrl}
                                placeholder="URL Файла"
                            />

                            <UploadFileButton
                                onFileChange={(file) => {
                                    console.log(file);
                                    setFieldValue("file", file);
                                }}
                                name="file"
                            >
                                <FileIcon />
                            </UploadFileButton>
                        </div>

                        <TextSubtitle color="error" style={errorStyle}>
                            {touched.file && errors.file}
                        </TextSubtitle>
                    </Paper>

                    <div className="auth-buttons-wrapper register">
                        <Checkbox
                            error={touched.confirm && errors.confirm}
                            checked={values.confirm}
                            onChange={(e) => {
                                setFieldValue("confirm", e.target.checked);
                            }}
                            name="confirm"
                        >
                            Я прочитал и принимаю <br />
                            <AuthLink color="gold" href="#">
                                правила сервиса
                            </AuthLink>
                        </Checkbox>
                        <MainButton disabled={isSubmitting} type="submit">
                            Купить
                        </MainButton>
                    </div>
                </form>
            )}
        </Formik>
    );
};

export default OrderForm;
