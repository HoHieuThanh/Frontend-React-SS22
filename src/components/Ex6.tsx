import { Spinner, Stack } from 'react-bootstrap'

function Ex6() {
  return (
    <div>
        <Stack gap={3}>

        <Spinner animation="border" variant="primary" />
      <Spinner animation="border" variant="secondary" />
      <Spinner animation="border" variant="success" />
        </Stack>
    </div>
  )
}

export default Ex6