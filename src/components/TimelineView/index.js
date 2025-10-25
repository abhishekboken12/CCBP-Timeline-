// Write your code here
import {Component} from 'react'
import CourseTimelineCard from '../CourseTimelineCard'
import ProjectTimelineCard from '../ProjectTimelineCard'
import {Chrono} from 'react-chrono'

import './index.css'

class TimelineView extends Component {
  renderTimeLineCard = eachItem => {
    if (eachItem.categoryId === 'COURSE') {
      return <CourseTimelineCard key={eachItem.id} courseDetails={eachItem} />
    }
    return <ProjectTimelineCard key={eachItem.id} projectDetails={eachItem} />
  }

  render() {
    const {timelineItemsList} = this.props
    return (
      <div className="app-container">
        <h1>MY JOURNEY OF CCBP 4.0</h1>
        <div className="chrono-container custom-scroll">
          <Chrono
            theme={{
              primary: 'blue',
              secondary: 'yellow',
              cardBgColor: 'yellow',
              cardForeColor: 'violet',
              titleColor: 'red',
            }}
            mode="VERTICAL_ALTERNATING"
            items={timelineItemsList}
          >
            {timelineItemsList.map(eachItem =>
              this.renderTimeLineCard(eachItem),
            )}
          </Chrono>
        </div>
      </div>
    )
  }
}

export default TimelineView
