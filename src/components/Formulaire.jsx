import { Component } from "react";

class Formulaire extends Component {
    state = { 
        message: ''
     } 

     handleChange = event => {
        const message = event.target.value
        //this.setState({message: message})
        this.setState({message})
     }

     createMessage = () => {
        const {pseudo, addMessage} = this.props
        
        const message = {
            pseudo: pseudo,
            message: this.state.message
        }

        addMessage(message)

        // reset
        this.setState({message:""})

     }

     handleSubmit = event => {
        event.preventDefault()
        // créer l'objet 
        // {
        //     pseudo: login,
        //     message: message
        // }
        this.createMessage()
     }

    render() { 
        return (
            <form className="form" onSubmit={this.handleSubmit}>
                <textarea 
                    value={this.state.message}
                    onChange={this.handleChange}
                    maxLength='140'
                    required
                />
                <div className="info">
                    140
                </div>
                <button type="submit">
                    Envoyer
                </button>
            </form>
        );
    }
}
 
export default Formulaire;