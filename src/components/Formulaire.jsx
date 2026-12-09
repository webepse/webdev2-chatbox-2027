import { Component } from "react";

class Formulaire extends Component {
    state = { 
        message: '',
        length: this.props.length
     } 

     handleChange = event => {
        const message = event.target.value
        const length = this.props.length - message.length
        //this.setState({message: message, length:length})
        this.setState({message, length})
     }

     createMessage = () => {
        const {pseudo, addMessage, length} = this.props
        
        const message = {
            pseudo: pseudo,
            message: this.state.message
        }

        addMessage(message)

        // reset
        this.setState({message:"", length:length})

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

     handleKeyUp = event => {
        if(event.key === "Enter"){
            this.createMessage()
        }
     }

    render() { 
        return (
            <form className="form" onSubmit={this.handleSubmit}>
                <textarea 
                    value={this.state.message}
                    onChange={this.handleChange}
                    maxLength={this.props.length}
                    onKeyUp={this.handleKeyUp}
                    required
                />
                <div className="info">
                    {this.state.length}
                </div>
                <button type="submit">
                    Envoyer
                </button>
            </form>
        );
    }
}
 
export default Formulaire;