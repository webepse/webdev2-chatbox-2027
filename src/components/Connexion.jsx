import { Component } from "react";
import { Navigate } from 'react-router-dom'

class Connexion extends Component {
    state = { 
        pseudo: "Jordan",
        goToChat: false
     } 

     handleSubmit = (event) => {
        event.preventDefault()
        this.setState({goToChat:true})
     }

     handleSubmit2 = function handleSubmit3(event){
        event.preventDefault()
        this.setState({goToChat:true})
     }

    // fonction anonyme () => {}
    // function ano () => test
    // function ano () => return test
    // function ano () => (test 
    //   instruction
    // )

     handleChange = event => {
        const pseudo = event.target.value
        //this.setState({pseudo:pseudo})
        this.setState({pseudo})
     }
    render() { 
        if(this.state.goToChat){
            return <Navigate to={`/pseudo/${this.state.pseudo}`} />
        }

        return (
            <div className="connexionBox">
                <form className="connexion" onSubmit={this.handleSubmit}>
                    <input 
                        value={this.state.pseudo}
                        placeholder="Pseudo"
                        type="text"
                        onChange={this.handleChange}
                        required
                    />
                    <button type="submit">GO</button>
                </form>
            </div>
        );
    }
}
 
export default Connexion;