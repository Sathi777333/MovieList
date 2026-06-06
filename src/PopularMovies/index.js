import {Component} from 'react'

class PopularMovies extends Component {
  state = {
    movies: [],
  }

  componentDidMount() {
    this.getPopularMoviesDetails()
  }

  getPopularMoviesDetails = async () => {
    const API_KEY = '54f64d1055dd6f32329868dc94d644a4'
    const popularMoviesUrl = `https://api.themoviedb.org/3/movie/popular?api_key=${API_KEY}&language=en-US&page=1`

    const options = {
      method: 'GET',
    }

    try {
      const response = await fetch(popularMoviesUrl, options)
      const data = await response.json()
      console.log(data)
      this.setState({movies: data.results})
    } catch (error) {
      console.error('Error fetching movies:', error)
    }
  }

  render() {
    const {movies} = this.state
    return (
      <div>
        <h2>Popular Movies</h2>
        <ul>
          {movies.map(movie => (
            <li key={movie.id}>{movie.title}</li>
          ))}
        </ul>
      </div>
    )
  }
}

export default PopularMovies
