import {Component} from 'react'
import Loader from 'react-loader-spinner'
import ListCard from '../ListCard'

import './index.css'

const categoriesList = [
  {id: 'ALL', displayText: 'All'},
  {id: 'STATIC', displayText: 'Static'},
  {id: 'RESPONSIVE', displayText: 'Responsive'},
  {id: 'DYNAMIC', displayText: 'Dynamic'},
  {id: 'REACT', displayText: 'React'},
]
const apiStatusConstants = {
  initial: 'INITIAL',
  success: 'SUCCESS',
  failure: 'FAILURE',
  inProgress: 'IN_PROGRESS',
}

class Projects extends Component {
  state = {
    projectsData: [],
    apiStatus: apiStatusConstants.initial,
    selectOption: 'ALL',
  }

  componentDidMount() {
    this.getProjectsData()
  }

  getProjectsData = async () => {
    this.setState({apiStatus: apiStatusConstants.inProgress})
    const {selectOption} = this.state
    const apiUrl = `https://apis.ccbp.in/ps/projects?category=${selectOption}`
    const options = {
      method: 'GET',
    }

    const respose = await fetch(apiUrl, options)
    const data = await respose.json()

    console.log(data)

    if (respose.ok) {
      const updatedData = data.projects.map(obj => ({
        id: obj.id,
        name: obj.name,
        imageUrl: obj.image_url,
      }))
      this.setState({
        projectsData: updatedData,
        apiStatus: apiStatusConstants.success,
      })
    } else {
      this.setState({apiStatus: apiStatusConstants.failure})
    }
  }

  onChangeOption = event => {
    this.setState({selectOption: event.target.value}, this.getProjectsData)
  }

  renderProjectsView = () => {
    const {projectsData} = this.state

    return (
      <ul>
        {projectsData.map(each => (
          <ListCard key={each.id} projectDetails={each} />
        ))}
      </ul>
    )
  }

  renderLoadingView = () => (
    <div data-testid="loader" className="loader">
      <Loader type="ThreeDots" width="50px" height="50px" color="#328af2" />
    </div>
  )

  onRetry = () => {
    this.getProjectsData()
  }

  renderFailureView = () => (
    <div className="failure-container">
      <img
        src="https://assets.ccbp.in/frontend/react-js/projects-showcase/failure-img.png"
        alt="failure view"
        className="failure-img"
      />
      <h1 className="err-heading">Oops! Something Went Wrong</h1>
      <p className="err-msg">
        We cannot seem to find the page you are looking for.
      </p>
      <button type="button" className="retry-btn" onClick={this.onRetry}>
        Retry
      </button>
    </div>
  )

  renderSuccessView = () => {
    const {apiStatus} = this.state

    switch (apiStatus) {
      case apiStatusConstants.inProgress:
        return this.renderLoadingView()
      case apiStatusConstants.success:
        return this.renderProjectsView()
      case apiStatusConstants.failure:
        return this.renderFailureView()
      default:
        return null
    }
  }

  render() {
    const {selectOption} = this.state
    return (
      <div className="container">
        <nav className="navbar">
          <img
            src="https://assets.ccbp.in/frontend/react-js/projects-showcase/website-logo-img.png"
            alt="website logo"
            className="logo"
          />
        </nav>
        <select
          className="select-container"
          value={selectOption}
          onChange={this.onChangeOption}
        >
          {categoriesList.map(list => (
            <option value={list.id} key={list.id}>
              {list.displayText}
            </option>
          ))}
        </select>
        {this.renderSuccessView()}
      </div>
    )
  }
}

export default Projects
