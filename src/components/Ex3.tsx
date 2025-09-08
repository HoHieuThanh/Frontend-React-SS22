import { Button, Card, Stack } from 'react-bootstrap'

function Ex3() {
  return (
    <div>
        <Stack direction="horizontal" gap={4}>

        <Card className='text-center' style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://ngocnguyen.vn/cdn/images/202403/goods_img/lenovo-legion-5-ryzen-series-5-rtx-3050ti-156-inch-model-2021-G15901-1710405982968.png" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Stack direction="horizontal">
            <Button className="p-2" variant="primary">Go somewhere</Button>
            <Card.Text className="ms-auto p-2">1.000.000đ</Card.Text>
        </Stack>
      </Card.Body>
    </Card>

    <Card className='text-center' style={{ width: '18rem' }}>
      <Card.Img variant="top" src="https://ngocnguyen.vn/cdn/images/202403/goods_img/lenovo-legion-5-ryzen-series-5-rtx-3050ti-156-inch-model-2021-G15901-1710405982968.png" />
      <Card.Body>
        <Card.Title>Card Title</Card.Title>
        <Card.Text>
          Some quick example text to build on the card title and make up the
          bulk of the card's content.
        </Card.Text>
        <Stack direction="horizontal">
            <Button className="p-2" variant="primary">Go somewhere</Button>
            <Card.Text className="ms-auto p-2">8.000.000đ</Card.Text>
        </Stack>
      </Card.Body>
    </Card>

    </Stack>
    </div>
  )
}

export default Ex3