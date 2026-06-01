import { Formik, Form, Field, ErrorMessage } from 'formik'
import { Button, Col, Form as BSForm, Row } from 'react-bootstrap'
import * as Yup from 'yup'
import { useNavigate } from 'react-router-dom'
import { useCart } from '../../context/CartContext'

const PAYMENT_CASH = 'cash'
const PAYMENT_CARD_COURIER = 'card_courier'
const PAYMENT_ONLINE = 'online'

const schema = Yup.object({
  name: Yup.string().trim().required('Укажите имя'),
  phone: Yup.string()
    .trim()
    .required('Укажите телефон')
    .matches(/^\+7[\s-]?\(?\d{3}\)?[\s-]?\d{3}[\s-]?\d{2}[\s-]?\d{2}$/, {
      message: 'Формат: +7 (XXX) XXX-XX-XX',
    }),
  address: Yup.string()
    .trim()
    .required('Укажите адрес')
    .min(10, 'Адрес должен быть не короче 10 символов'),
  payment: Yup.string().required('Выберите способ оплаты'),
  changeFrom: Yup.number().when('payment', {
    is: PAYMENT_CASH,
    then: (s) =>
      s
        .typeError('Введите число')
        .positive('Сумма должна быть больше 0')
        .nullable(),
    otherwise: (s) => s.notRequired(),
  }),
  comment: Yup.string().max(500),
})

function generateOrderId() {
  const num = Math.floor(100000 + Math.random() * 900000)
  return `BR-${num}`
}

export default function CheckoutForm({ disabled }) {
  const navigate = useNavigate()
  const { clearCart } = useCart()

  return (
    <Formik
      initialValues={{
        name: '',
        phone: '',
        address: '',
        payment: '',
        changeFrom: '',
        comment: '',
      }}
      validationSchema={schema}
      onSubmit={(values, { setSubmitting }) => {
        const orderId = generateOrderId()
        clearCart()
        navigate(`/order-success/${orderId}`, {
          state: { order: { ...values, orderId } },
        })
        setSubmitting(false)
      }}
    >
      {({ values, isSubmitting }) => (
        <Form noValidate>
          <Row className="g-3">
            <Col md={6}>
              <BSForm.Group>
                <BSForm.Label>Имя *</BSForm.Label>
                <Field
                  name="name"
                  type="text"
                  className="form-control"
                  placeholder="Ваше имя"
                />
                <ErrorMessage name="name" component="div" className="text-danger small" />
              </BSForm.Group>
            </Col>
            <Col md={6}>
              <BSForm.Group>
                <BSForm.Label>Телефон *</BSForm.Label>
                <Field
                  name="phone"
                  type="tel"
                  className="form-control"
                  placeholder="+7 (777) 123-45-67"
                />
                <ErrorMessage name="phone" component="div" className="text-danger small" />
              </BSForm.Group>
            </Col>
            <Col xs={12}>
              <BSForm.Group>
                <BSForm.Label>Адрес доставки *</BSForm.Label>
                <Field
                  name="address"
                  type="text"
                  className="form-control"
                  placeholder="ул. Абая, д. 10, кв. 25"
                />
                <ErrorMessage name="address" component="div" className="text-danger small" />
              </BSForm.Group>
            </Col>
            <Col md={6}>
              <BSForm.Group>
                <BSForm.Label>Способ оплаты *</BSForm.Label>
                <Field as="select" name="payment" className="form-select">
                  <option value="">Выберите...</option>
                  <option value={PAYMENT_CASH}>Наличные</option>
                  <option value={PAYMENT_CARD_COURIER}>Картой курьеру</option>
                  <option value={PAYMENT_ONLINE}>Онлайн</option>
                </Field>
                <ErrorMessage name="payment" component="div" className="text-danger small" />
              </BSForm.Group>
            </Col>
            {values.payment === PAYMENT_CASH && (
              <Col md={6}>
                <BSForm.Group>
                  <BSForm.Label>Сдача с</BSForm.Label>
                  <Field
                    name="changeFrom"
                    type="number"
                    className="form-control"
                    placeholder="5000"
                  />
                  <ErrorMessage name="changeFrom" component="div" className="text-danger small" />
                </BSForm.Group>
              </Col>
            )}
            <Col xs={12}>
              <BSForm.Group>
                <BSForm.Label>Комментарий</BSForm.Label>
                <Field
                  as="textarea"
                  name="comment"
                  rows={3}
                  className="form-control"
                  placeholder="Домофон, подъезд, пожелания..."
                />
              </BSForm.Group>
            </Col>
          </Row>
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-100 mt-4"
            disabled={disabled || isSubmitting}
          >
            Оформить заказ
          </Button>
        </Form>
      )}
    </Formik>
  )
}
