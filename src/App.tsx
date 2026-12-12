import './App.css'
import Hero from './designsystem/ui/Hero'
import PhotoCollection from './designsystem/ui/PhotoCollection'
import ProductsOverview from './designsystem/ui/ProductsOverview'
import ProductsUseCases from './designsystem/ui/ProductsUseCases'
import ProblemInsights from './designsystem/ui/ProblemInsights'
import TrustedBy from './designsystem/ui/TrustedBy'

function App() {

  return (
    <div className='app'>
      <Hero />
      <PhotoCollection />
      <div className="appsections">
        <div className="pagesection">
          <h6 className="sectiontitle">Overview</h6><div className="sectiondivider"></div>
        </div>
        <ProductsOverview />
        <div className="pagesection">
          <h6 className="sectiontitle">Use Cases</h6><div className="sectiondivider"></div>
        </div>
        <ProductsUseCases />
        <div className="pagesection">
          <h6 className="sectiontitle">Insights</h6><div className="sectiondivider"></div>
        </div>
        <ProblemInsights />
      </div>
      {/* <TrustedBy /> */}
    </div>
  )
}

export default App
