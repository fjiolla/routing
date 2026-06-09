import { useParams } from 'react-router-dom'

function Category() {
    const {id} = useParams()
    return (
        <div className='text-center text-3xl'>
            <h1>This is category page : {id}</h1>
        </div>
    )
}

export default Category;