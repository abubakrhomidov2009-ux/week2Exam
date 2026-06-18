import Card from '@mui/material/Card';
import CardActions from '@mui/material/CardActions';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';

const imgUrl = "https://to-dos-api.softclub.tj/images"

export default function Cards({el, deletUser, handleOpenEdit}) {
  const displayImage = el.images && el.images.length > 0 
    ? `${imgUrl}/${el.images[0].imageName}` 
    : 'https://placehold.co/300x140?text=No+Image';

  return (
    <Card sx={{ maxWidth: 300, width: '100%' }}>
      <CardMedia
        sx={{ height: 140 }}
        image={displayImage}
        title={el.name}
      />
      <CardContent>
        <Typography gutterBottom variant="h5" component="div">
          {el.name}
        </Typography>
        <Typography variant="body2" sx={{ color: 'text.secondary' }}>
          {el.description}
        </Typography>
      </CardContent>
      <CardActions sx={{display:"flex", justifyContent:"space-between"}}>
        <Button variant='outlined' size="small" onClick={() => handleOpenEdit(el)}>Edit</Button>
        <Button variant='outlined' color='error' size="small" onClick={() => deletUser(el.id)}>Delete</Button>
      </CardActions>
    </Card>
  );
}